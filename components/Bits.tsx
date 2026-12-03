import Link from "next/link";
export const wrap = "mx-auto max-w-[1480px] px-5 md:px-10";
export function PageHero({ eyebrow, title, sub, cta = true }: { eyebrow?: string; title: string; sub?: string; cta?: boolean }) {
  return (
    <section className={`${wrap} pb-16 pt-14 md:pb-28 md:pt-28`}>
      {eyebrow && <p className="eyebrow mb-6 text-[17px] text-brand md:text-[22px]">{eyebrow}</p>}
      <h1 className="max-w-[1200px] text-[46px] leading-[0.97] tracking-tightest md:text-[92px]">{title}</h1>
      {sub && <p className="mt-8 max-w-[1000px] text-[20px] leading-snug md:text-[30px]">{sub}</p>}
      {cta && <div className="mt-9 flex flex-wrap gap-3"><Link href="/sign-up" className="rounded-full bg-brand px-8 py-4 text-[20px] font-medium text-white hover:bg-[#004a9c]">Get started ↗</Link><Link href="/sign-in" className="rounded-full border border-brand px-8 py-4 text-[20px] font-medium text-brand">Sign in</Link></div>}
    </section>
  );
}
export function CtaBand({ title = "Ready to see what your catalog is leaving on the table?" }: { title?: string }) {
  return (
    <section className="bg-black px-5 py-20 text-center text-white md:px-10 md:py-32">
      <h2 className="mx-auto max-w-[1000px] text-[38px] leading-none tracking-tightest md:text-[80px]">{title}</h2>
      <Link href="/sign-up" className="mt-10 inline-block rounded-full bg-brand px-9 py-4 text-[20px] font-medium">Get started ↗</Link>
    </section>
  );
}
