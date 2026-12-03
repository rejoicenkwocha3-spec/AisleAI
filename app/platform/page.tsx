import Shell from "@/components/Shell";
import ProductCard from "@/components/ProductCard";
import { PageHero, CtaBand, wrap } from "@/components/Bits";
import { products, productGroups } from "@/lib/content";
export const metadata = { title: "Platform" };
export default function Page() {
  return (
    <Shell>
      <PageHero eyebrow="AisleAI Platform" title="A connected system of intelligent discovery channels" sub="One central Commerce Reasoning Engine interprets behaviour, context and intent to deliver the right products to the right person, everywhere they shop." />
      <section className={`${wrap} pb-24 md:pb-36`}>
        {productGroups.map((g) => (
          <div key={g} className="mb-14"><div className="mb-5 flex items-center gap-5"><span className="eyebrow whitespace-nowrap text-[18px] md:text-[26px]">{g}</span><span className="h-px flex-1 bg-ink" /></div>
            <div className="grid gap-3 md:grid-cols-3">{products.filter((p) => p.group === g).map((p) => <ProductCard key={p.slug} p={p} />)}</div></div>
        ))}
      </section>
      <CtaBand />
    </Shell>
  );
}
