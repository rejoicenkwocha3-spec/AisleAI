import Shell from "@/components/Shell";
import { PageHero, CtaBand, wrap } from "@/components/Bits";
export const metadata = { title: "Blog" };
const posts = [["Why zero-result searches are your cheapest revenue win", "Search", "6 min"], ["Split/Test Digest: what a year of ranking experiments taught us", "Experiments", "9 min"], ["Answer engines are the new shelf. Is your catalog ready?", "Commerce AEO", "7 min"], ["Attribute debt: the hidden tax on discovery", "Data", "5 min"]];
export default function Page() {
  return (<Shell><PageHero eyebrow="Blog" title="Ideas from the frontier of commerce search and discovery" cta={false} />
    <section className={`${wrap} pb-24 md:pb-36`}><div className="divide-y divide-black/10 border-y border-black/10">{posts.map(([t, c, m]) => (<article key={t} className="flex flex-col justify-between gap-3 py-8 md:flex-row md:items-center"><h3 className="max-w-[800px] text-[28px] leading-[1.05] tracking-tightest md:text-[42px]">{t}</h3><p className="eyebrow text-black/50">{c} · {m}</p></article>))}</div></section><CtaBand /></Shell>);
}
