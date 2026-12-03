import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { inferAttributes } from "@/lib/analyze";
import { geminiJson, hasGemini } from "@/lib/gemini";

const Body = z.object({ ids: z.array(z.string().uuid()).min(1).max(20) });
export async function POST(req: Request) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Select 1–20 products." }, { status: 400 });
  const { data: prods, error } = await sb.from("aisle_products").select("id,title,description,category,attributes").in("id", parsed.data.ids);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!prods?.length) return NextResponse.json({ error: "No matching products." }, { status: 404 });
  const cost = Math.max(1, Math.ceil(prods.length / 10));
  const { error: ce } = await sb.rpc("aisle_consume_credits", { n: cost, action: "attribute_enrichment" });
  if (ce) return NextResponse.json({ error: /insufficient/.test(ce.message) ? "You're out of credits. Upgrade your plan in Billing." : ce.message }, { status: /insufficient/.test(ce.message) ? 402 : 500 });

  let aiMap: Record<string, Record<string, string>> | null = null;
  if (hasGemini()) {
    try {
      aiMap = await geminiJson<Record<string, Record<string, string>>>(
        `Infer missing structured ecommerce attributes (e.g. color, material, fit, use_case, features) ONLY when clearly supported by the text. Products: ${JSON.stringify(prods.map((p) => ({ id: p.id, title: p.title, description: p.description, category: p.category })))}`,
        `an object keyed by product id, each value an object of string attributes`);
    } catch { aiMap = null; }
  }
  const updated: { id: string; title: string; added: Record<string, string> }[] = [];
  for (const p of prods) {
    const found = { ...inferAttributes(p), ...(aiMap?.[p.id] ?? {}) };
    const existing = (p.attributes ?? {}) as Record<string, string>;
    const added = Object.fromEntries(Object.entries(found).filter(([k, v]) => typeof v === "string" && v && !(k in existing)));
    if (Object.keys(added).length) {
      await sb.from("aisle_products").update({ attributes: { ...existing, ...added } }).eq("id", p.id);
    }
    updated.push({ id: p.id, title: p.title, added });
  }
  return NextResponse.json({ updated, ai: !!aiMap, cost });
}
