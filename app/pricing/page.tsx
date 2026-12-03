import Link from "next/link";
import Shell from "@/components/Shell";
import { PageHero, CtaBand, wrap } from "@/components/Bits";
import { plans } from "@/lib/content";
export const metadata = { title: "Pricing" };
const faqs = [["How do credits work?", "Each AI audit or enrichment run uses credits based on catalog size. Credits reset monthly on your plan date."], ["How is my plan activated?", "Pay through the secure checkout link for your plan. We verify payment against your account email, then activate your plan and credits."], ["Can I change plans?", "Yes. Upgrade at any time from Billing; the new allowance applies once payment is verified."], ["Is my catalog data private?", "Yes. Your data is isolated per account with row-level security and never used to train shared models."]];
export default function Page() {
  return (
    <Shell>
      <PageHero eyebrow="Pricing" title="Simple plans that grow with your catalog" sub="Start with a plan that fits today. Move up when your discovery program does." cta={false} />
      <section className={`${wrap} pb-24`}>
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.id} className={`flex flex-col rounded-[28px] p-8 md:p-10 ${"popular" in p && p.popular ? "bg-brand text-white" : "bg-mist"}`}>
              <div className="flex items-center justify-between"><h3 className="text-[32px] font-medium tracking-tightest">{p.name}</h3>{"popular" in p && p.popular && <span className="rounded-full bg-white/20 px-3 py-1 text-sm">Most popular</span>}</div>
              <p className="mt-2 opacity-75">{p.blurb}</p>
              <p className="mt-8 text-[72px] font-medium leading-none tracking-tightest">${p.price}<span className="text-[22px] opacity-70"> /mo</span></p>
              <ul className="mt-8 flex-1 space-y-3 text-[18px]">{p.feats.map((f) => <li key={f} className="flex gap-3"><span>✓</span>{f}</li>)}</ul>
              <Link href={`/sign-up?plan=${p.id}`} className={`mt-10 rounded-full px-8 py-4 text-center text-[19px] font-medium ${"popular" in p && p.popular ? "bg-white text-brand" : "bg-ink text-white"}`}>Get started ↗</Link>
            </div>
          ))}
        </div>
      </section>
      <section className={`${wrap} pb-24 md:pb-36`}><h2 className="mb-10 text-[38px] tracking-tightest md:text-[64px]">Questions</h2>
        <div className="divide-y divide-black/10 border-y border-black/10">{faqs.map(([q, a]) => <details key={q} className="group py-6"><summary className="flex cursor-pointer list-none justify-between text-[24px] font-medium tracking-tight md:text-[30px]">{q}<span className="transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-[800px] text-[19px] text-black/65">{a}</p></details>)}</div></section>
      <CtaBand />
    </Shell>
  );
}
