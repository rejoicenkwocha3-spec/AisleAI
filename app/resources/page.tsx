import Link from "next/link";
import Shell from "@/components/Shell";
import { PageHero, CtaBand, wrap } from "@/components/Bits";
export const metadata = { title: "Resources" };
const r = [["Report", "The Journey of a Query", "Why behavioural data belongs in every stage of discovery."], ["Guide", "Zero-results playbook", "Eight fixes for the searches that return nothing."], ["Webinar", "Explainable ranking in practice", "A walkthrough of the glass-box approach."], ["Guide", "Preparing your catalog for answer engines", "Attribute and content foundations for AI assistants."], ["Comparison", "AisleAI vs alternatives", "How a reasoning-first approach differs from rules and keyword search."], ["Docs", "Getting started", "Import a catalog and run your first audit."]];
export default function Page() {
  return (<Shell><PageHero eyebrow="Resources" title="Reports, guides and webinars for the future of retail" cta={false} />
    <section className={`${wrap} pb-24 md:pb-36`}><div className="grid gap-4 md:grid-cols-3">{r.map(([t, h, d]) => (<Link href="/blog" key={h} className="rounded-[26px] bg-mist p-8 transition hover:-translate-y-1 hover:shadow-xl md:min-h-[320px]"><p className="eyebrow text-brand">{t}</p><h3 className="mt-16 text-[30px] leading-[1.05] tracking-tightest">{h}</h3><p className="mt-3 text-black/60">{d}</p></Link>))}</div></section><CtaBand /></Shell>);
}
