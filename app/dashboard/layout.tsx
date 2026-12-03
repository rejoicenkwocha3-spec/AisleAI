import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import { supabaseServer } from "@/lib/supabase/server";
import DashNav from "@/components/DashNav";
export const dynamic = "force-dynamic";
export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/sign-in");
  await sb.rpc("aisle_ensure_profile");
  const { data: prof } = await sb.from("aisle_profiles").select("plan,credits").maybeSingle();
  return (
    <div className="min-h-screen bg-mist md:flex">
      <aside className="border-b border-black/10 bg-white md:sticky md:top-0 md:h-screen md:w-[270px] md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between px-5 py-4 md:block md:p-6"><Link href="/"><Logo className="[&_span]:text-[24px]" /></Link></div>
        <DashNav />
        <div className="hidden px-6 pt-6 md:block">
          <div className="rounded-2xl bg-haze p-4 text-sm"><p className="font-medium capitalize">{prof?.plan ?? "free"} plan</p><p className="mt-1 text-black/60">{prof ? `${prof.credits} credits left` : "Run the SQL setup to enable credits"}</p><Link href="/dashboard/billing" className="mt-3 inline-block text-brand">Upgrade →</Link></div>
          <p className="mt-6 truncate text-xs text-black/50">{user.email}</p>
          <form action="/auth/signout" method="post"><button className="mt-2 text-sm text-black/70 underline">Sign out</button></form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-10">{children}</main>
    </div>
  );
}
