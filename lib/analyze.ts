export type Prod = { id: string; title: string; description: string | null; category: string | null; price: number | null; attributes: Record<string, string> | null };
const STOP = new Set(["a","an","the","for","and","or","of","with","in","on","to","under","over","best","good","cheap"]);
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, " ");
export const tokens = (s: string) => norm(s).split(/\s+/).filter((t) => t && !STOP.has(t));
const stem = (t: string) => t.replace(/(ing|es|s)$/, "");

export function scoreProduct(q: string[], p: Prod) {
  const hay = { title: tokens(p.title).map(stem), cat: tokens(p.category ?? "").map(stem), desc: tokens(p.description ?? "").map(stem), attr: tokens(Object.values(p.attributes ?? {}).join(" ")).map(stem) };
  let s = 0; let hit = 0;
  for (const t of q.map(stem)) {
    const w = hay.title.includes(t) ? 4 : hay.cat.includes(t) ? 3 : hay.attr.includes(t) ? 3 : hay.desc.includes(t) ? 1.5 : 0;
    if (w) hit++; s += w;
  }
  return { score: q.length ? (s / (q.length * 4)) * (hit / q.length) : 0, hit };
}

export type QueryResult = { query: string; matches: number; topScore: number; coverage: number; verdict: "good" | "weak" | "zero"; top: { id: string; title: string; score: number }[]; issues: string[] };

export function analyzeQueries(queries: string[], products: Prod[]) {
  const results: QueryResult[] = queries.map((query) => {
    const q = tokens(query);
    const scored = products.map((p) => ({ p, ...scoreProduct(q, p) })).filter((x) => x.hit > 0).sort((a, b) => b.score - a.score);
    const full = scored.filter((x) => x.hit === q.length).length;
    const topScore = scored[0]?.score ?? 0;
    const issues: string[] = [];
    if (!scored.length) issues.push("No product matches any term. Add synonyms or attributes for this intent.");
    else {
      if (full === 0) issues.push("No product satisfies every term in the query; results are partial matches.");
      if (topScore < 0.4) issues.push("Best match is weak. Titles or attributes likely lack the shopper's vocabulary.");
      if (scored.length > 0 && scored.slice(0, 5).every((x) => !x.p.attributes || !Object.keys(x.p.attributes).length)) issues.push("Top results have no structured attributes, so faceting and ranking rely on text only.");
    }
    const verdict = !scored.length ? "zero" : topScore >= 0.6 && full > 0 ? "good" : "weak";
    return { query, matches: scored.length, topScore: +topScore.toFixed(2), coverage: q.length ? +(Math.max(...scored.map((x) => x.hit), 0) / q.length).toFixed(2) : 0, verdict, top: scored.slice(0, 3).map((x) => ({ id: x.p.id, title: x.p.title, score: +x.score.toFixed(2) })), issues } as QueryResult;
  });
  const n = results.length || 1;
  return {
    results,
    stats: { queries: results.length, zero: results.filter((r) => r.verdict === "zero").length, weak: results.filter((r) => r.verdict === "weak").length, good: results.filter((r) => r.verdict === "good").length, health: Math.round((results.filter((r) => r.verdict === "good").length / n) * 100) },
  };
}

// Deterministic attribute inference (used when no Gemini key is configured)
const COLORS = ["black","white","red","blue","green","yellow","pink","purple","orange","brown","grey","gray","navy","beige","silver","gold"];
const MATERIALS = ["cotton","leather","wool","linen","denim","silk","polyester","nylon","wood","steel","glass","ceramic","rubber","suede"];
const FEATURES = ["waterproof","wireless","organic","vegan","lightweight","insulated","breathable","adjustable","rechargeable","non-stick"];
export function inferAttributes(p: Pick<Prod, "title" | "description">) {
  const t = tokens(`${p.title} ${p.description ?? ""}`);
  const out: Record<string, string> = {};
  const c = COLORS.find((x) => t.includes(x)); if (c) out.color = c;
  const m = MATERIALS.find((x) => t.includes(x)); if (m) out.material = m;
  const f = FEATURES.filter((x) => t.includes(x)); if (f.length) out.features = f.join(", ");
  return out;
}
