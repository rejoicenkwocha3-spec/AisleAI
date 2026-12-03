import Shell from "@/components/Shell";
import { PageHero, wrap } from "@/components/Bits";
export const metadata = { title: "Security & Compliance" };
export default function Page() {
  return (<Shell><PageHero eyebrow="Security & Compliance" title="Your data stays yours" cta={false} />
    <section className={`${wrap} pb-28 grid gap-4 md:grid-cols-2`}>{[["Row-level isolation", "Every record is scoped to its owner with database row-level security."], ["Encrypted in transit and at rest", "All traffic uses TLS; data is encrypted at rest by our database provider."], ["No shared training", "Your catalog and behavioural data are never used to train models for other customers."], ["Server-side secrets", "API keys and payment verification live only on the server."]].map(([t, d]) => <div key={t} className="rounded-[26px] bg-mist p-8 md:p-10"><h3 className="text-[30px] tracking-tightest">{t}</h3><p className="mt-3 text-[19px] text-black/65">{d}</p></div>)}</section></Shell>);
}
