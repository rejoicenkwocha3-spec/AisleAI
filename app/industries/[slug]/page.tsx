import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import ProductCard from "@/components/ProductCard";
import { PageHero, CtaBand, wrap } from "@/components/Bits";
import { industries, products } from "@/lib/content";
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) { return { title: industries.find((x) => x.slug === params.slug)?.name }; }
export default function Page({ params }: { params: { slug: string } }) {
  const i = industries.find((x) => x.slug === params.slug); if (!i) notFound();
  return (
    <Shell>
      <PageHero eyebrow="Industries" title={i.headline} sub={i.blurb} />
      <section className={`${wrap} pb-24`}><div className="grid gap-4 md:grid-cols-2">{i.points.map((t, n) => (<div key={t} className="flex gap-6 rounded-[26px] bg-mist p-8 md:p-10"><span className="eyebrow text-brand">0{n + 1}</span><p className="text-[22px] leading-snug md:text-[28px]">{t}</p></div>))}</div></section>
      <section className={`${wrap} pb-24 md:pb-36`}><h2 className="mb-10 text-[38px] tracking-tightest md:text-[64px]">Recommended for {i.name}</h2><div className="grid gap-3 md:grid-cols-3">{products.slice(2, 5).map((p) => <ProductCard key={p.slug} p={p} />)}</div></section>
      <CtaBand />
    </Shell>
  );
}
