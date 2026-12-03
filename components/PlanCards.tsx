import Link from "next/link";
import { plans } from "@/lib/content";
export default function PlanCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {plans.map((p) => {
        const pop = "popular" in p && p.popular;
        return (
          <div key={p.id} className={`flex flex-col rounded-[28px] p-8 md:p-10 ${pop ? "bg-brand text-white" : "bg-mist"}`}>
            <div className="flex items-center justify-between"><h3 className="text-[32px] font-medium tracking-tightest">{p.name}</h3>{pop && <span className="rounded-full bg-white/20 px-3 py-1 text-sm">Most popular</span>}</div>
            <p className="mt-2 opacity-75">{p.blurb}</p>
            <p className="mt-8 text-[72px] font-medium leading-none tracking-tightest">${p.price}<span className="text-[22px] opacity-70"> /mo</span></p>
            <ul className="mt-8 flex-1 space-y-3 text-[18px]">{p.feats.map((f) => <li key={f} className="flex gap-3"><span>✓</span>{f}</li>)}</ul>
            <a href={p.cta} target="_blank" rel="noopener noreferrer" className={`mt-10 rounded-full px-8 py-4 text-center text-[19px] font-medium ${pop ? "bg-white text-brand" : "bg-ink text-white"}`}>Buy {p.name} · ${p.price} ↗</a>
            <Link href={`/sign-up?plan=${p.id}`} className={`mt-3 text-center text-[16px] underline ${pop ? "text-white/85" : "text-black/60"}`}>Create your account first</Link>
          </div>
        );
      })}
    </div>
  );
}
