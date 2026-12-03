import { notFound } from "next/navigation";
import Link from "next/link";
import Shell from "@/components/Shell";
import ProductCard from "@/components/ProductCard";
import { PageHero, CtaBand, wrap } from "@/components/Bits";
import { products } from "@/lib/content";
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) { const p = products.find((x) => x.slug === params.slug); return { title: p?.name }; }
export default function Page({ params }: { params: { slug: string } }) {
  const p = products.find((x) => x.slug === params.slug); if (!p) notFound();
  const more = products.filter((x) => x.slug !== p.slug && x.group === p.group).concat(products.filter((x) => x.group !== p.group)).slice(0, 3);
  return (
    <Shell>
      <PageHero eyebrow={`${p.group}${p.beta ? " · Beta" : ""}`} title={p.headline} sub={p.blurb} />
      <section className={`${wrap} pb-24`}>
        <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#2f6bd0,#0a2f80)] p-8 text-white md:p-16">
          <p className="eyebrow text-sm text-white/60">{p.name}</p>
          <p className="mt-4 max-w-[900px] text-[30px] leading-tight tracking-tightest md:text-[56px]">{p.blurb}</p>
          <div className="mt-10 grid grid-cols-3 gap-3 md:grid-cols-6">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="aspect-square rounded-xl bg-white/15" />)}</div>
        </div>
      </section>
      <section className={`${wrap} pb-24 md:pb-36`}>
        <h2 className="mb-12 text-[38px] tracking-tightest md:text-[64px]">What it does</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {p.points.map((t, i) => (<div key={t} className="flex gap-6 rounded-[26px] bg-mist p-8 md:p-10"><span className="eyebrow text-brand">0{i + 1}</span><p className="text-[22px] leading-snug md:text-[28px]">{t}</p></div>))}
        </div>
      </section>
      <section className="bg-mist py-20 md:py-32"><div className={wrap}>
        <h2 className="mb-12 text-[38px] tracking-tightest md:text-[64px]">How it works</h2>
        <ol className="grid gap-4 md:grid-cols-3">{[["Connect", "Import your catalog by CSV or sync. AisleAI maps your attributes automatically."], ["Reason", "The engine combines catalog, behavioural and contextual signals to score every result."], ["Improve", "Review explanations, apply fixes and measure lift against a holdout."]].map(([t, d], i) => (<li key={t} className="rounded-[26px] bg-white p-8"><span className="eyebrow text-brand">Step {i + 1}</span><h3 className="mt-6 text-[30px] tracking-tightest">{t}</h3><p className="mt-3 text-[19px] text-black/65">{d}</p></li>))}</ol>
      </div></section>
      <section className={`${wrap} py-20 md:py-32`}>
        <h2 className="mb-10 text-[38px] tracking-tightest md:text-[64px]">Works best with</h2>
        <div className="grid gap-3 md:grid-cols-3">{more.map((m) => <ProductCard key={m.slug} p={m} />)}</div>
        <Link href="/platform" className="mt-8 inline-block text-[20px] text-brand">See the whole platform →</Link>
      </section>
      <CtaBand />
    </Shell>
  );
}
