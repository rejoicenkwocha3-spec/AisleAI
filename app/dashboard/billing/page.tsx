import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { plans } from "@/lib/content";
export const dynamic = "force-dynamic";
export const metadata = { title: "Billing" };
export default async function Page() {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const [prof, subs, usage] = await Promise.all([
    sb.from("aisle_profiles").select("plan,credits").maybeSingle(),
    sb.from("aisle_subscriptions").select("plan,status,activated_at").order("created_at", { ascending: false }).limit(5),
    sb.from("aisle_usage_events").select("action,credits,created_at").order("created_at", { ascending: false }).limit(8),
  ]);
  return (
    <div className="mx-auto max-w-[1100px]">
      <h1 className="text-[38px] font-medium tracking-tightest">Billing</h1>
      <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm"><p className="text-sm text-black/50">Current plan</p><p className="text-4xl font-medium capitalize tracking-tightest">{prof.data?.plan ?? "free"}</p><p className="mt-1 text-black/60">{prof.data?.credits ?? "–"} credits remaining</p></div>
      <div className="mt-6 rounded-2xl bg-haze p-5 text-[15px]"><b>How activation works:</b> pay at the secure checkout using <b>{user?.email}</b> (the same email as this account). We verify the payment, then activate your plan and credits. A redirect alone never unlocks a plan, so activation may take a short while.</div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{plans.map((p) => (<div key={p.id} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm"><h3 className="text-2xl font-medium">{p.name}</h3><p className="mt-2 text-4xl font-medium tracking-tightest">${p.price}<span className="text-base text-black/50">/mo</span></p><ul className="mt-4 flex-1 space-y-1.5 text-[15px] text-black/70">{p.feats.map((f) => <li key={f}>✓ {f}</li>)}</ul>{prof.data?.plan === p.id ? <span className="mt-5 rounded-full bg-emerald-100 py-3 text-center font-medium text-emerald-800">Current plan</span> : <a href={p.cta} target="_blank" rel="noopener noreferrer" className="mt-5 rounded-full bg-brand py-3 text-center font-medium text-white">Upgrade to {p.name} ↗</a>}</div>))}</div>
      <h2 className="mt-10 text-2xl font-medium">Subscription history</h2>
      <div className="mt-3 space-y-2">{subs.data?.length ? subs.data.map((s: any, i) => <p key={i} className="rounded-xl bg-white p-4 shadow-sm capitalize">{s.plan} · {s.status} {s.activated_at && `· ${new Date(s.activated_at).toLocaleDateString()}`}</p>) : <p className="text-black/55">No paid subscriptions yet.</p>}</div>
      <h2 className="mt-10 text-2xl font-medium">Recent usage</h2>
      <div className="mt-3 space-y-2">{usage.data?.length ? usage.data.map((u: any, i) => <p key={i} className="flex justify-between rounded-xl bg-white p-4 shadow-sm"><span>{u.action.replace(/_/g, " ")}</span><span className="text-black/50">−{u.credits} · {new Date(u.created_at).toLocaleString()}</span></p>) : <p className="text-black/55">No usage yet.</p>}</div>
      <p className="mt-8 text-sm text-black/50">Questions about a payment? <Link className="text-brand" href="/contact">Contact us</Link>.</p>
    </div>
  );
}
