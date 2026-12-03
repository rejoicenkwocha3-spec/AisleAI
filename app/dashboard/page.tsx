import Link from "next/link";
import SetupNotice from "@/components/SetupNotice";
import { supabaseServer } from "@/lib/supabase/server";
import { isMissingTable } from "@/lib/db";
export const metadata = { title: "Dashboard" };
export default async function Page() {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const [prof, prods, audits] = await Promise.all([
    sb.from("aisle_profiles").select("full_name,plan,credits").maybeSingle(),
    sb.from("aisle_products").select("id", { count: "exact", head: true }),
    sb.from("aisle_audits").select("id,summary,created_at,result").order("created_at", { ascending: false }).limit(5),
  ]);
  const missing = isMissingTable(prof.error) || isMissingTable(prods.error);
  const name = prof.data?.full_name || user?.user_metadata?.full_name || user?.email?.split("@")[0];
  const card = "rounded-2xl bg-white p-6 shadow-sm";
  return (
    <div className="mx-auto max-w-[1100px]">
      <h1 className="text-[38px] font-medium tracking-tightest md:text-[52px]">Welcome, {name}</h1>
      <p className="mt-2 text-lg text-black/60">Here’s where your discovery program stands.</p>
      {missing && <div className="mt-6"><SetupNotice /></div>}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className={card}><p className="text-sm text-black/50">Credits</p><p className="mt-2 text-5xl font-medium tracking-tightest">{prof.data?.credits ?? "–"}</p></div>
        <div className={card}><p className="text-sm text-black/50">Products in catalog</p><p className="mt-2 text-5xl font-medium tracking-tightest">{prods.count ?? "–"}</p></div>
        <div className={card}><p className="text-sm text-black/50">Plan</p><p className="mt-2 text-5xl font-medium capitalize tracking-tightest">{prof.data?.plan ?? "free"}</p></div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[["1. Add products", "Import your catalog or add items by hand.", "/dashboard/catalog"], ["2. Run a Search Audit", "Test real shopper queries against your catalog.", "/dashboard/audit"], ["3. Enrich attributes", "Fill in the missing attributes that hurt discovery.", "/dashboard/enrich"]].map(([t, d, h]) => (
          <Link key={h} href={h} className="rounded-2xl bg-brand p-6 text-white transition hover:-translate-y-0.5"><h3 className="text-xl font-medium">{t}</h3><p className="mt-2 text-white/80">{d}</p></Link>
        ))}
      </div>
      <h2 className="mt-12 text-2xl font-medium tracking-tight">Recent audits</h2>
      <div className="mt-4 space-y-3">
        {audits.data?.length ? audits.data.map((a: any) => (<div key={a.id} className={card}><p className="text-sm text-black/50">{new Date(a.created_at).toLocaleString()} · health {a.result?.stats?.health ?? 0}%</p><p className="mt-1">{a.summary}</p></div>)) : <p className="text-black/55">No audits yet.</p>}
      </div>
    </div>
  );
}
