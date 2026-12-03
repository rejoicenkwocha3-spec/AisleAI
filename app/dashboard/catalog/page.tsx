"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import SetupNotice from "@/components/SetupNotice";
import { isMissingTable } from "@/lib/db";

type P = { id: string; title: string; description: string; category: string; price: number | null; attributes: Record<string, string> };
const field = "w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 outline-none focus:border-brand";
export default function Catalog() {
  const sb = supabaseBrowser();
  const [rows, setRows] = useState<P[]>([]);
  const [missing, setMissing] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [f, setF] = useState({ title: "", description: "", category: "", price: "" });
  const [csv, setCsv] = useState("");
  async function load() {
    const { data, error } = await sb.from("aisle_products").select("*").order("created_at", { ascending: false }).limit(500);
    if (isMissingTable(error)) return setMissing(true);
    setRows((data as P[]) ?? []);
  }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);
  async function add(e: React.FormEvent) {
    e.preventDefault(); setMsg(null);
    if (!f.title.trim()) return setMsg("Title is required.");
    const price = f.price ? Number(f.price) : null; if (f.price && Number.isNaN(price)) return setMsg("Price must be a number.");
    const { error } = await sb.from("aisle_products").insert({ title: f.title.trim(), description: f.description, category: f.category, price });
    if (error) return setMsg(error.message);
    setF({ title: "", description: "", category: "", price: "" }); load();
  }
  async function importCsv() {
    setMsg(null);
    const lines = csv.split("\n").map((l) => l.trim()).filter(Boolean);
    const items = lines.map((l) => { const [title, category = "", price = "", description = ""] = l.split(",").map((x) => x.trim()); return { title, category, price: price && !Number.isNaN(Number(price)) ? Number(price) : null, description }; }).filter((i) => i.title && i.title.toLowerCase() !== "title");
    if (!items.length) return setMsg("Paste rows as: title, category, price, description");
    const { error } = await sb.from("aisle_products").insert(items.slice(0, 500));
    if (error) return setMsg(error.message);
    setCsv(""); setMsg(`Imported ${Math.min(items.length, 500)} products.`); load();
  }
  async function del(id: string) { await sb.from("aisle_products").delete().eq("id", id); load(); }
  if (missing) return <SetupNotice />;
  return (
    <div className="mx-auto max-w-[1100px]">
      <h1 className="text-[38px] font-medium tracking-tightest">Catalog</h1>
      <p className="mt-1 text-black/60">The products AisleAI reasons over. {rows.length} loaded.</p>
      {msg && <p className="mt-4 rounded-xl bg-white px-4 py-3 text-sm shadow-sm">{msg}</p>}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <form onSubmit={add} className="space-y-3 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-medium">Add a product</h2>
          <input className={field} placeholder="Title *" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
          <div className="grid grid-cols-2 gap-3"><input className={field} placeholder="Category" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} /><input className={field} placeholder="Price" inputMode="decimal" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} /></div>
          <textarea className={field} rows={2} placeholder="Description" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
          <button className="rounded-full bg-brand px-6 py-2.5 font-medium text-white">Add product</button>
        </form>
        <div className="space-y-3 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-medium">Bulk import</h2>
          <textarea className={`${field} font-mono text-sm`} rows={5} placeholder={"Trail running shoes, Footwear, 89, Lightweight waterproof trail shoe\nLinen throw blanket, Home, 45, Soft beige linen"} value={csv} onChange={(e) => setCsv(e.target.value)} />
          <button onClick={importCsv} className="rounded-full bg-ink px-6 py-2.5 font-medium text-white">Import rows</button>
        </div>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[640px] text-left text-[15px]"><thead className="border-b text-black/50"><tr><th className="p-4">Title</th><th>Category</th><th>Price</th><th>Attributes</th><th /></tr></thead>
          <tbody>{rows.map((r) => (<tr key={r.id} className="border-b border-black/5"><td className="p-4 font-medium">{r.title}</td><td>{r.category}</td><td>{r.price ?? ""}</td><td className="max-w-[260px] text-black/60">{Object.entries(r.attributes ?? {}).map(([k, v]) => `${k}: ${v}`).join(" · ")}</td><td><button onClick={() => del(r.id)} className="pr-4 text-red-600">Delete</button></td></tr>))}
            {!rows.length && <tr><td colSpan={5} className="p-8 text-center text-black/50">No products yet.</td></tr>}</tbody></table>
      </div>
    </div>
  );
}
