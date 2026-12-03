"use client";
import { useState } from "react";
const badge = { good: "bg-emerald-100 text-emerald-800", weak: "bg-amber-100 text-amber-800", zero: "bg-red-100 text-red-800" } as const;
export default function Audit() {
  const [text, setText] = useState("waterproof trail shoes\nlinen blanket\ngift for runner");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [res, setRes] = useState<any>(null);
  async function run() {
    setErr(null); setRes(null);
    const queries = text.split("\n").map((s) => s.trim()).filter(Boolean);
    if (!queries.length) return setErr("Enter at least one query, one per line.");
    setBusy(true);
    try {
      const r = await fetch("/api/audit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ queries }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.setup ? "Database setup required: run supabase/001_aisleai.sql in Supabase." : j.error);
      setRes(j);
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }
  return (
    <div className="mx-auto max-w-[1100px]">
      <h1 className="text-[38px] font-medium tracking-tightest">Search Audit</h1>
      <p className="mt-1 text-black/60">Test real shopper queries against your catalog. Costs 1 credit per run.</p>
      <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
        <label className="text-sm font-medium">Queries (one per line, up to 25)</label>
        <textarea className="mt-2 w-full rounded-xl border border-black/15 p-4 font-mono text-[15px] outline-none focus:border-brand" rows={6} value={text} onChange={(e) => setText(e.target.value)} />
        <button disabled={busy} onClick={run} className="mt-4 rounded-full bg-brand px-7 py-3 font-medium text-white disabled:opacity-60">{busy ? "Analysing…" : "Run audit"}</button>
        {err && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{err}</p>}
      </div>
      {res && (
        <div className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-4">{[["Health", `${res.stats.health}%`], ["Strong", res.stats.good], ["Weak", res.stats.weak], ["Zero results", res.stats.zero]].map(([l, v]) => <div key={l as string} className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-black/50">{l}</p><p className="mt-1 text-4xl font-medium tracking-tightest">{v}</p></div>)}</div>
          <div className="rounded-2xl bg-haze p-6"><p className="text-sm text-black/50">{res.ai ? "AI recommendation (Gemini)" : "Summary"}</p><p className="mt-1 text-lg">{res.summary}</p></div>
          {res.results.map((r: any) => (
            <div key={r.query} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xl font-medium">“{r.query}”</p><span className={`rounded-full px-3 py-1 text-sm ${badge[r.verdict as keyof typeof badge]}`}>{r.verdict === "zero" ? "No results" : r.verdict === "good" ? "Strong" : "Weak"} · {r.matches} matches</span></div>
              {r.top.length > 0 && <p className="mt-2 text-black/60">Top: {r.top.map((t: any) => `${t.title} (${t.score})`).join(" · ")}</p>}
              {r.issues.map((i: string) => <p key={i} className="mt-2 text-sm text-amber-800">⚠ {i}</p>)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
