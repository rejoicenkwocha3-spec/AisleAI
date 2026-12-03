import Link from "next/link";
import Shell from "@/components/Shell";
import Reveal from "@/components/Reveal";
import HeroPanel from "@/components/HeroPanel";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/content";
import PlanCards from "@/components/PlanCards";

const wrap = "mx-auto max-w-[1480px] px-5 md:px-10";
const by = (slug: string) => products.find((p) => p.slug === slug)!;
const Label = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-5 flex items-center gap-5"><span className="eyebrow whitespace-nowrap text-[17px] md:text-[26px]">{children}</span><span className="h-px flex-1 bg-ink" /></div>
);
const stories = [
  { h: "How a 40,000-SKU home goods store could lift conversion by rethinking zero-result searches", q: "Illustrative scenario: shoppers searching for “cozy reading nook ideas” hit empty pages. Intent-aware fallbacks map the query to lighting, seating and throws, so the page converts instead of bouncing.", who: "Example scenario", role: "Home goods retailer" },
  { h: "What a grocery merchandiser can do when ranking explains itself", q: "Illustrative scenario: a merchandiser asks why oat milk ranks below a promoted brand. The Merchant Intelligence Agent traces the signals, flags a stale attribute and proposes the fix in one click.", who: "Example scenario", role: "Grocery merchandising lead" },
];

export default function Home() {
  const group = (g: string) => products.filter((p) => p.group === g);
  return (
    <Shell>
      {/* 1 Hero */}
      <section className={`${wrap} pt-14 md:pt-28`}>
        <h1 className="rise max-w-[1350px] text-[50px] font-normal leading-[0.95] tracking-tightest md:text-[78px] xl:text-[96px]">
          The <s className="decoration-[4px] md:decoration-[6px]">search engine</s> reasoning engine powering commerce discovery
        </h1>
        <p className="mt-8 text-[22px] md:text-[32px]">AisleAI doesn’t just personalise — it reasons.</p>
        <p className="mt-4 max-w-[1300px] text-[19px] leading-snug md:text-[30px]">Our AI-native platform interprets behaviour, context, and intent to deliver high-converting results across every shopper touchpoint.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/sign-up" className="rounded-full bg-brand px-8 py-4 text-[20px] font-medium text-white transition hover:bg-[#004a9c]">Get started ↗</Link>
          <Link href="/sign-in" className="rounded-full border border-brand px-8 py-4 text-[20px] font-medium text-brand transition hover:bg-brand/5">Sign in</Link>
        </div>
        <HeroPanel />
      </section>

      {/* 2 Smarter results */}
      <section className={`${wrap} py-24 md:py-40`}>
        <Reveal className="grid gap-10 md:grid-cols-2 md:gap-24">
          <h2 className="text-[44px] leading-[0.98] tracking-tightest md:text-[84px]">Smarter results, fueled by reasoning</h2>
          <div className="space-y-6 text-[20px] leading-snug md:pt-4 md:text-[28px]">
            <p>AisleAI ingests behavioural, contextual and catalog data so every shopper gets the optimal result, not just in search, but across onsite agents, browse, recommendations and more.</p>
            <p>The outcome: personalised, thoughtful experiences that actually convert.</p>
          </div>
        </Reveal>
      </section>

      {/* 3 Every type of discovery */}
      <section className={`${wrap} pb-24 md:pb-36`}>
        <Reveal><h2 className="mb-12 text-[40px] leading-none tracking-tightest md:mb-16 md:text-[72px]">Enabling every type of product discovery</h2></Reveal>
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
          <div><Label>AI Shopping Agents</Label><div className="grid gap-3">{group("Shopping Agents").map((p) => <ProductCard key={p.slug} p={p} />)}</div></div>
          <div><Label>Onsite Shopper Experiences</Label><div className="grid gap-3 sm:grid-cols-2">{group("Onsite Shopper Experiences").map((p) => <ProductCard key={p.slug} p={p} />)}</div></div>
          <div><Label>Offsite Shopper Experiences</Label><div className="grid gap-3 sm:grid-cols-2">{group("Offsite Shopper Experiences").map((p) => <ProductCard key={p.slug} p={p} />)}</div></div>
          <div><Label>Insights &amp; Automations</Label><div className="grid gap-3 sm:grid-cols-2">{group("Insights & Automations").map((p, i) => <ProductCard key={p.slug} p={p} className={i === 0 ? "sm:col-span-2" : ""} />)}</div></div>
        </div>
      </section>

      {/* 4 Agents */}
      <section className="bg-mist py-24 md:py-40">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2 md:gap-24`}>
          <Reveal>
            <h2 className="text-[42px] leading-[0.98] tracking-tightest md:text-[76px]">Agents that add ease and expertise</h2>
            <p className="mt-8 max-w-[600px] text-[20px] leading-snug md:text-[28px]">Help customers discover new products and solve lingering questions by interacting naturally across your site.</p>
            <Link href="/products/product-insights-agent" className="mt-9 inline-block rounded-full bg-ink px-8 py-4 text-[19px] font-medium text-white">See our Product Insights Agent →</Link>
          </Reveal>
          <Reveal>
            <div className="rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-40px_rgba(0,87,184,.5)] md:p-8">
              <p className="eyebrow text-sm text-black/45">Product Insights Agent</p>
              {[["Will this jacket stay dry on a long hike?", "Yes. It has a 20k mm waterproof rating with taped seams, and 82% of reviewers mention staying dry in heavy rain."], ["Does it fit true to size?", "It runs slightly roomy. Shoppers who usually wear a medium choose a small about 40% of the time."]].map(([q, a]) => (
                <div key={q} className="mt-5 space-y-3"><p className="ml-auto w-fit max-w-[85%] rounded-2xl bg-brand px-4 py-3 text-white">{q}</p><p className="max-w-[90%] rounded-2xl bg-haze px-4 py-3 text-black/80">{a}</p></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5 Connected */}
      <section className={`${wrap} py-24 md:py-40`}>
        <Reveal className="grid gap-10 md:grid-cols-2 md:gap-24">
          <h2 className="text-[42px] leading-[0.98] tracking-tightest md:text-[76px]">Connected experiences that make each other smarter</h2>
          <p className="text-[20px] leading-snug md:pt-4 md:text-[28px]">Reinforcement learning across a connected set of touchpoints means every discovery experience keeps getting smarter about your shoppers. The result is one holistic, personalised journey whether they search, browse or talk to an agent.</p>
        </Reveal>
        <div className="mt-16 grid gap-3 sm:grid-cols-3">
          {["Search", "Browse", "Agents"].map((t, i) => (<div key={t} className="relative aspect-[4/3] overflow-hidden rounded-[26px] grad-onsite p-7 text-white"><span className="eyebrow">{`0${i + 1}`}</span><p className="absolute bottom-7 left-7 text-[36px] tracking-tightest">{t}</p><div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/20 blur-2xl" /></div>))}
        </div>
      </section>

      {/* 6 All we do */}
      <section className="bg-ink py-24 text-white md:py-40">
        <Reveal className={`${wrap} text-center`}>
          <h2 className="mx-auto max-w-[1100px] text-[44px] leading-[0.98] tracking-tightest md:text-[88px]">Product discovery for commerce is all we do.</h2>
          <p className="mx-auto mt-8 max-w-[760px] text-[20px] text-white/70 md:text-[28px]">We’ve built a sophisticated platform that solves for this, and only this.</p>
        </Reveal>
      </section>

      {/* 7 Recognition & stats */}
      <section className={`${wrap} py-24 md:py-36`}>
        <Label>Principles</Label>
        <h2 className="max-w-[1200px] text-[40px] leading-[1] tracking-tightest md:text-[72px]">Built to be measured, explained and trusted</h2>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {[["Glass-box ranking", "Every position in every result can be explained in plain language, down to the attribute."], ["Holdout-tested lift", "Revenue impact is proven against a control group rather than assumed."], ["Catalog-grounded AI", "Agents only recommend products you stock, with attributes you can audit."]].map(([t, d], i) => (
            <div key={t} className={`rounded-[28px] p-8 md:min-h-[360px] md:p-10 ${["bg-ink text-white", "bg-brand text-white", "bg-haze"][i]}`}><p className="eyebrow text-sm opacity-60">0{i + 1}</p><h3 className="mt-24 text-[32px] leading-none tracking-tightest">{t}</h3><p className="mt-4 text-[19px] opacity-80">{d}</p></div>
          ))}
        </div>
        <div className="mt-20 grid gap-10 border-t border-ink/20 pt-12 md:grid-cols-3">
          {[{ v: "13", u: "", l: "connected discovery modules" }, { v: "<10", u: "min", l: "from sign-up to your first audit" }, { v: "6", u: "", l: "industry playbooks" }].map((s) => (
            <div key={s.l}><p className="text-[72px] font-medium leading-none tracking-tightest md:text-[104px]">{s.v}<span className="ml-2 text-[28px] md:text-[40px]">{s.u}</span></p><p className="mt-3 text-[19px] text-black/60 md:text-[22px]">{s.l}</p></div>
          ))}
        </div>
      </section>

      {/* 8 Stories */}
      <section id="stories" className="bg-mist py-24 md:py-36">
        <div className={wrap}>
          <Label>Scenarios</Label>
          <div className="grid gap-5 md:grid-cols-2">
            {stories.map((s) => (
              <article key={s.h} className="flex flex-col justify-between rounded-[28px] bg-white p-8 md:p-12">
                <h3 className="text-[28px] leading-[1.05] tracking-tightest md:text-[40px]">{s.h}</h3>
                <p className="mt-6 text-[18px] leading-snug text-black/70 md:text-[21px]">“{s.q}”</p>
                <p className="mt-8"><b className="block text-[18px] font-medium">{s.who}</b><span className="text-black/55">{s.role}</span></p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-black/50">Scenarios are illustrative of how AisleAI is designed to be used, not customer testimonials.</p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={`${wrap} py-24 md:py-36`}>
        <Label>Pricing</Label>
        <h2 className="mb-12 max-w-[1100px] text-[40px] leading-none tracking-tightest md:mb-16 md:text-[72px]">Simple plans that grow with your catalog</h2>
        <PlanCards />
      </section>

      {/* 9 Audit */}
      <section className="bg-black px-5 py-24 text-white md:px-10 md:py-36">
        <div className="mx-auto max-w-[1480px]">
          <h2 className="text-center text-[44px] leading-none tracking-tightest md:text-[104px]">Request an AisleAI Audit</h2>
          <p className="mx-auto mt-8 max-w-[1000px] text-center text-[19px] text-white/80 md:text-[30px]">Get a custom brief of how product discovery can improve on your site, delivered in your workspace.</p>
          <div className="mt-16 grid gap-5 md:grid-cols-2">
            <div className="rounded-[28px] bg-[linear-gradient(135deg,#cfe3f7,#f0ecfb)] p-8 text-ink md:p-12">
              <div className="flex items-center gap-4"><span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white">⌕</span><h3 className="text-[32px] font-medium tracking-tightest">Search Audit</h3></div>
              <ul className="mt-10 grid gap-5 text-[19px] sm:grid-cols-2">{["Analyse search results quality", "Uncover lost revenue opportunities", "Pinpoint irrelevant results from complex queries", "Uncover UX opportunities for search, autocomplete and listings"].map((t) => <li key={t} className="flex gap-3"><span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs text-white">✓</span>{t}</li>)}</ul>
              <Link href="/sign-up" className="mt-12 inline-block rounded-full bg-ink px-8 py-4 text-[20px] font-medium text-white">Run a Search Audit ↗</Link>
            </div>
            <div className="rounded-[28px] bg-[linear-gradient(135deg,#6e86c9,#6aa6dc)] p-8 text-white md:p-12">
              <div className="flex items-center gap-4"><span className="grid h-14 w-14 place-items-center rounded-full bg-brand">✦</span><h3 className="text-[32px] font-medium tracking-tightest">Agentic Audit</h3></div>
              <ul className="mt-10 grid gap-5 text-[19px] sm:grid-cols-2">{["Learn where agents can improve conversion on your site", "Identify friction points where agents sustain momentum", "See in-market examples of agentic experiences for your business", "Get recommended next steps for adding agentic experiences"].map((t) => <li key={t} className="flex gap-3"><span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-xs text-brand">✓</span>{t}</li>)}</ul>
              <Link href="/sign-up" className="mt-12 inline-block rounded-full bg-black px-8 py-4 text-[20px] font-medium text-white">Get an Agentic Audit ↗</Link>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
