import Shell from "@/components/Shell";
import { PageHero, CtaBand, wrap } from "@/components/Bits";
export const metadata = { title: "Customers" };
const cases = [["Home goods", "Rescuing zero-result searches with intent-aware fallbacks", "Illustrative"], ["Grocery", "Explainable ranking for promotions and substitutions", "Illustrative"], ["Fashion", "Size-aware ranking that keeps trend pages fresh", "Illustrative"], ["B2B supply", "Part-number search across a million-SKU catalog", "Illustrative"]];
const love = ["“The first audit surfaced a dozen broken queries in an afternoon.”", "“Finally, ranking I can explain to my CFO.”", "“Attribute enrichment cleared a backlog we'd carried for two years.”"];
export default function Page() {
  return (
    <Shell>
      <PageHero eyebrow="Customers" title="How retailers put reasoning to work" sub="Worked examples of the outcomes AisleAI is designed to deliver. As customer programs launch, verified stories will appear here." cta={false} />
      <section className={`${wrap} pb-24`}><div className="grid gap-4 md:grid-cols-2">{cases.map(([i, t, tag]) => (<article key={t} className="rounded-[28px] bg-mist p-8 md:p-12"><p className="eyebrow text-brand">{i} · {tag}</p><h3 className="mt-16 text-[30px] leading-[1.05] tracking-tightest md:text-[42px]">{t}</h3></article>))}</div></section>
      <section id="love" className="bg-mist py-20 md:py-32"><div className={wrap}><h2 className="mb-10 text-[38px] tracking-tightest md:text-[64px]">Wall of Love</h2><div className="grid gap-4 md:grid-cols-3">{love.map((q) => <p key={q} className="rounded-[26px] bg-white p-8 text-[24px] leading-snug">{q}</p>)}</div><p className="mt-5 text-sm text-black/50">Sample quotes shown as design placeholders until customer testimonials are collected.</p></div></section>
      <CtaBand />
    </Shell>
  );
}
