import Link from "next/link";
import Shell from "@/components/Shell";
import { PageHero, CtaBand, wrap } from "@/components/Bits";
import PlanCards from "@/components/PlanCards";
export const metadata = { title: "Pricing" };
const faqs = [["How do credits work?", "Each AI audit or enrichment run uses credits based on catalog size. Credits reset monthly on your plan date."], ["How is my plan activated?", "Pay through the secure checkout link for your plan. We verify payment against your account email, then activate your plan and credits."], ["Can I change plans?", "Yes. Upgrade at any time from Billing; the new allowance applies once payment is verified."], ["Is my catalog data private?", "Yes. Your data is isolated per account with row-level security and never used to train shared models."]];
export default function Page() {
  return (
    <Shell>
      <PageHero eyebrow="Pricing" title="Simple plans that grow with your catalog" sub="Start with a plan that fits today. Move up when your discovery program does." cta={false} />
      <section className={`${wrap} pb-24`}>
        <PlanCards />
        <p className="mt-6 text-center text-[16px] text-black/55">Use the same email at checkout as on your AisleAI account so your plan can be activated.</p>
      </section>
      <section className={`${wrap} pb-24 md:pb-36`}><h2 className="mb-10 text-[38px] tracking-tightest md:text-[64px]">Questions</h2>
        <div className="divide-y divide-black/10 border-y border-black/10">{faqs.map(([q, a]) => <details key={q} className="group py-6"><summary className="flex cursor-pointer list-none justify-between text-[24px] font-medium tracking-tight md:text-[30px]">{q}<span className="transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-[800px] text-[19px] text-black/65">{a}</p></details>)}</div></section>
      <CtaBand />
    </Shell>
  );
}
