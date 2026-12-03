import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { analyzeQueries, type Prod } from "@/lib/analyze";
import { geminiJson, hasGemini } from "@/lib/gemini";

const Body = z.object({ queries: z.array(z.string().trim().min(2).max(120)).min(1).max(25) });
export async function POST(req: Request) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Provide 1–25 search queries (2–120 characters each)." }, { status: 400 });
  const queries = [...new Set(parsed.data.queries)];

  const { data: products, error: pe } = await sb.from("aisle_products").select("id,title,description,category,price,attributes").limit(5000);
  if (pe) return NextResponse.json({ error: pe.message, setup: /schema cache|does not exist/i.test(pe.message) }, { status: 500 });
  if (!products?.length) return NextResponse.json({ error: "Add products to your catalog first." }, { status: 400 });

  const { error: ce } = await sb.rpc("aisle_consume_credits", { n: 1, action: "search_audit" });
  if (ce) return NextResponse.json({ error: /insufficient/.test(ce.message) ? "You're out of credits. Upgrade your plan in Billing." : ce.message }, { status: /insufficient/.test(ce.message) ? 402 : 500 });

  const analysis = analyzeQueries(queries, products as Prod[]);
  let summary = `${analysis.stats.good} of ${analysis.stats.queries} queries return strong results; ${analysis.stats.zero} return nothing and ${analysis.stats.weak} are weak.`;
  let ai = false;
  if (hasGemini()) {
    try {
      const out = await geminiJson<{ summary: string }>(
        `You are an ecommerce search analyst. Given this deterministic audit of shopper queries against a product catalog, write a concise (max 90 words) prioritised recommendation. Audit: ${JSON.stringify({ stats: analysis.stats, problems: analysis.results.filter((r) => r.verdict !== "good").map((r) => ({ q: r.query, issues: r.issues })) })}`, `{"summary": string}`);
      if (out?.summary) { summary = out.summary; ai = true; }
    } catch { /* fall back to deterministic summary */ }
  }
  await sb.from("aisle_audits").insert({ kind: "search", queries, result: analysis, summary });
  const { data: prof } = await sb.from("aisle_profiles").select("credits").maybeSingle();
  return NextResponse.json({ ...analysis, summary, ai, credits: prof?.credits });
}
