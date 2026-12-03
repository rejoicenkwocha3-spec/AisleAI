import Link from "next/link";
import type { Product } from "@/lib/content";
import { Brain, Compass, Search, Star, Layers, Bookmark, BarChart3, MessageCircle, Mail, Store, ShoppingCart, Sliders, Lightbulb, HelpCircle, Sparkles } from "lucide-react";
const icons: Record<string, any> = { "ai-shopping-agent": Brain, "product-insights-agent": Compass, "search-autosuggest": Search, browse: Compass, recommendations: Star, "retail-media": Layers, collections: Bookmark, quizzes: HelpCircle, "commerce-aeo": BarChart3, "cross-channel-discovery": Mail, "merchant-intelligence-agent": ShoppingCart, "attribute-enrichment": Lightbulb, "merchandiser-controls": Sliders };
const bg: Record<string, string> = { "Shopping Agents": "grad-agent", "Onsite Shopper Experiences": "grad-onsite", "Offsite Shopper Experiences": "grad-offsite", "Insights & Automations": "grad-insight" };
const solid = ["recommendations", "collections", "quizzes", "personal"];
export default function ProductCard({ p, className = "" }: { p: Product; className?: string }) {
  const Icon = icons[p.slug] ?? Sparkles;
  const cls = p.group === "Onsite Shopper Experiences" && solid.includes(p.slug) ? "bg-brand" : p.group === "Offsite Shopper Experiences" && p.slug === "cross-channel-discovery" ? "bg-brand" : bg[p.group];
  return (
    <Link href={`/products/${p.slug}`} className={`group relative flex min-h-[210px] flex-col rounded-[26px] p-6 text-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl md:min-h-[310px] md:p-8 ${cls} ${className}`}>
      <span className="mb-auto grid h-11 w-11 place-items-center rounded-full bg-white/30"><Icon size={20} /></span>
      <h3 className="mt-10 flex items-center gap-2 text-[26px] font-medium leading-none tracking-tightest md:text-[30px]">{p.name}{p.beta && <i className="rounded bg-white/25 px-2 py-0.5 text-xs not-italic">BETA</i>}</h3>
      <p className="mt-3 max-w-[460px] text-[18px] leading-[1.25] text-white/85">{p.blurb}</p>
    </Link>
  );
}
