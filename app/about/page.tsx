import Shell from "@/components/Shell";
import { PageHero, CtaBand, wrap } from "@/components/Bits";
export const metadata = { title: "About" };
export default function Page() {
  return (<Shell><PageHero eyebrow="About" title="AI in our DNA. Ecommerce as our only focus." sub="We're building the product discovery platform retailers can understand, steer and trust." cta={false} />
    <section className={`${wrap} pb-24 grid gap-4 md:grid-cols-3`}>{[["Focus", "We do one thing: help shoppers find the right product."], ["Transparency", "No black boxes. Every result can explain itself."], ["Craft", "Merchandisers are partners, not afterthoughts."]].map(([t, d]) => <div key={t} className="rounded-[26px] bg-mist p-8 md:min-h-[300px]"><h3 className="text-[34px] tracking-tightest">{t}</h3><p className="mt-3 text-[19px] text-black/65">{d}</p></div>)}</section>
    <section id="careers" className="bg-mist py-20 md:py-32"><div className={wrap}><h2 className="text-[38px] tracking-tightest md:text-[64px]">Careers</h2><p className="mt-5 max-w-[700px] text-[22px]">We're building the next generation of discovery. Tell us how you'd help: <a className="text-brand" href="/contact">get in touch</a>.</p></div></section>
    <CtaBand /></Shell>);
}
