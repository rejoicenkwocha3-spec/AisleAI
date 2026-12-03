import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
// Trusted administrative activation. Call only after confirming payment in the Selar dashboard
// (or from a verified Selar webhook). A redirect from the payment page is NEVER treated as proof.
const Body = z.object({ email: z.string().email(), plan: z.enum(["starter", "growth", "scale"]), reference: z.string().min(3) });
export async function POST(req: Request) {
  const secret = process.env.BILLING_ADMIN_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) return NextResponse.json({ error: "SUPABASE_SERVICE_ROLE_KEY is not configured" }, { status: 500 });
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key);
  const { error } = await admin.rpc("aisle_activate_plan", { p_email: b.data.email, p_plan: b.data.plan, p_ref: b.data.reference });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
