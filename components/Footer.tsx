import Link from "next/link";
import Logo from "./Logo";
const cols: [string, [string, string][]][] = [
  ["Technology", [["AisleAI Platform", "/platform"], ["Agentic Commerce", "/products/ai-shopping-agent"], ["Get started", "/sign-up"], ["Pricing", "/pricing"]]],
  ["Solutions", [["Search & Autosuggest", "/products/search-autosuggest"], ["Browse", "/products/browse"], ["Recommendations", "/products/recommendations"], ["Collections", "/products/collections"], ["AI Shopping Agent", "/products/ai-shopping-agent"], ["Product Insights Agent", "/products/product-insights-agent"], ["Merchant Intelligence Agent", "/products/merchant-intelligence-agent"], ["Attribute Enrichment", "/products/attribute-enrichment"], ["Quizzes", "/products/quizzes"], ["B2B Solutions", "/industries/b2b"]]],
  ["Resources", [["Resources Hub", "/resources"], ["Events", "/resources"], ["Reports, Guides & Webinars", "/resources"], ["Blog", "/blog"], ["Experiments", "/blog"], ["AisleAI vs Alternatives", "/resources"], ["Documentation", "/resources"]]],
  ["About", [["About Us", "/about"], ["Customers", "/customers"], ["Security & Compliance", "/security"], ["Careers", "/about#careers"], ["Contact", "/contact"]]],
];
export default function Footer() {
  return (
    <footer className="bg-ink px-5 pb-28 pt-20 text-white md:px-10">
      <div className="mx-auto grid max-w-[1480px] gap-12 md:grid-cols-[1.2fr_repeat(4,1fr)]">
        <div><div className="[&_span]:text-white"><Logo /></div><p className="mt-5 max-w-[260px] text-[16px] text-white/60">Product discovery for commerce is all we do.</p></div>
        {cols.map(([h, links]) => (
          <div key={h}><p className="mb-4 font-mono text-[13px] uppercase tracking-wider text-white/45">{h}</p>
            <ul className="space-y-2.5">{links.map(([t, href]) => (<li key={t}><Link href={href} className="text-[17px] text-white/85 hover:text-white">{t}</Link></li>))}</ul></div>
        ))}
      </div>
      <div className="mx-auto mt-16 flex max-w-[1480px] flex-wrap justify-between gap-4 border-t border-white/15 pt-8 text-[15px] text-white/50">
        <span>© {new Date().getFullYear()} AisleAI. All rights reserved.</span>
        <span className="flex gap-6"><Link href="/security">Privacy</Link><Link href="/security">Terms</Link><Link href="/contact">Contact</Link></span>
      </div>
    </footer>
  );
}
