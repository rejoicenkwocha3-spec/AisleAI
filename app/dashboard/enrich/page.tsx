"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import SetupNotice from "@/components/SetupNotice";
import { isMissingTable } from "@/lib/db";
export default function Enrich() {
  const sb = supabaseBrowser();
  const [rows, setRows] = useState<any[]>([]);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [out, setOut] = useState<any>(null);
  const [missing, setMissing] = useState(false);
  async function load() { const { data, error } = await sb.from("aisle_products").select("id,title,attributes").limit(200); if (isMissingTable(error)) return setMissing(true); setRows(data ?? []); }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);
  async function run() {
    setErr(null); setOut(null); if (!sel.size) return setErr("Select at least one product (max 20).");
    setBusy(true);
    try { const r = await fetch("/api/enrich", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ids: [...sel].slice(0, 20) }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error); setOut(j); load(); }
    catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }
  if (missing) return <SetupNotice />;
  return (
    <div className="mx-auto max-w-[1100px]">
      <h1 className="text-[38px] font-medium tracking-tightest">Attribute Enrichment</h1>
      <p className="mt-1 text-black/60">Infer missing attributes (colour, material, features…) from titles and descriptions. 1 credit per 10 products.</p>
      <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm md:p-6">
        <div className="max-h-[360px] divide-y overflow-y-auto">{rows.map((r) => (<label key={r.id} className="flex cursor-pointer items-center gap-3 py-3"><input type="checkbox" checked={sel.has(r.id)} onChange={() => { const n = new Set(sel); n.has(r.id) ? n.delete(r.id) : n.add(r.id); setSel(n); }} /><span className="flex-1 font-medium">{r.title}</span><span className="text-sm text-black/50">{Object.keys(r.attributes ?? {}).length} attrs</span></label>))}{!rows.length && <p className="p-6 text-center text-black/50">Add products in Catalog first.</p>}</div>
        <button disabled={busy} onClick={run} className="mt-4 rounded-full bg-brand px-7 py-3 font-medium text-white disabled:opacity-60">{busy ? "Enriching…" : `Enrich ${sel.size || ""} selected`}</button>
        {err && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{err}</p>}
      </div>
      {out && <div className="mt-6 space-y-3">{out.updated.map((u: any) => (<div key={u.id} className="rounded-2xl bg-white p-5 shadow-sm"><p className="font-medium">{u.title}</p><p className="text-black/60">{Object.keys(u.added).length ? Object.entries(u.added).map(([k, v]) => `+ ${k}: ${v}`).join(" · ") : "No new attributes found."}</p></div>))}<p className="text-sm text-black/50">{out.ai ? "Enriched with Gemini + rules." : "Enriched with built-in rules (set GEMINI_API_KEY for AI inference)."} Cost: {out.cost} credit(s).</p></div>}
    </div>
  );
}
