"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { products, productGroups, industries } from "@/lib/content";

const resources = [
  ["Reports & Guides", "New research, guidance and insights for the future of retail.", "/resources"],
  ["Blog", "The latest ideas from the frontier of commerce search and discovery.", "/blog"],
  ["Split/Test Digest", "The most interesting learnings from A/B testing at AisleAI.", "/blog"],
  ["Webinars & Events", "Educational sessions and in-person ecommerce events.", "/resources"],
  ["Partners", "Consultants, integrators and platforms we build with.", "/about"],
  ["Documentation", "How the components of the discovery suite fit together.", "/resources"],
];
const nav = ["Products", "Industries", "Customers", "Resources", "About"] as const;

function Menu_({ k }: { k: (typeof nav)[number] }) {
  const card = "block rounded-2xl p-3 transition hover:bg-black/[.04]";
  if (k === "Products")
    return (
      <div className="grid w-[1020px] grid-cols-4 gap-x-6">
        {productGroups.map((g) => (
          <div key={g}>
            <p className="mb-3 font-mono text-[12px] uppercase tracking-wider text-black/45">{g}</p>
            {products.filter((p) => p.group === g).map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className={card}>
                <span className="flex items-center gap-2 text-[16px] font-medium">{p.name}{p.beta && <i className="rounded bg-brand/10 px-1.5 text-[10px] not-italic text-brand">BETA</i>}</span>
                <span className="mt-0.5 block text-[13.5px] leading-snug text-black/55">{p.blurb}</span>
              </Link>
            ))}
          </div>
        ))}
        <Link href="/platform" className="col-span-4 mt-4 flex items-center justify-between rounded-2xl bg-haze p-5">
          <span><b className="block text-[16px] font-medium">All AisleAI Products</b><span className="text-[14px] text-black/60">A connected system of intelligent discovery channels, driven by one central reasoning engine.</span></span>
          <span className="text-brand">View platform →</span>
        </Link>
      </div>
    );
  if (k === "Industries")
    return (
      <div className="grid w-[640px] grid-cols-2 gap-1">
        {industries.map((i) => (<Link key={i.slug} href={`/industries/${i.slug}`} className={card}><span className="text-[16px] font-medium">{i.name}</span><span className="mt-0.5 block text-[13.5px] leading-snug text-black/55">{i.blurb}</span></Link>))}
      </div>
    );
  if (k === "Customers")
    return (
      <div className="w-[420px]">
        <Link href="/customers" className={card}><span className="text-[16px] font-medium">Case Studies</span><span className="block text-[13.5px] text-black/55">How enterprise brands and retailers use AisleAI.</span></Link>
        <Link href="/customers#love" className={card}><span className="text-[16px] font-medium">Wall of Love</span><span className="block text-[13.5px] text-black/55">What AisleAI customers have to say.</span></Link>
      </div>
    );
  if (k === "Resources")
    return (
      <div className="grid w-[640px] grid-cols-2 gap-1">
        {resources.map(([t, d, h]) => (<Link key={t} href={h} className={card}><span className="text-[16px] font-medium">{t}</span><span className="mt-0.5 block text-[13.5px] leading-snug text-black/55">{d}</span></Link>))}
      </div>
    );
  return (
    <div className="w-[420px]">
      <Link href="/about" className={card}><span className="text-[16px] font-medium">About Us</span><span className="block text-[13.5px] text-black/55">AI in our DNA, ecommerce as our only focus.</span></Link>
      <Link href="/about#careers" className={card}><span className="text-[16px] font-medium">Careers</span><span className="block text-[13.5px] text-black/55">Help build the next generation of discovery.</span></Link>
      <Link href="/pricing" className={card}><span className="text-[16px] font-medium">Pricing</span><span className="block text-[13.5px] text-black/55">Simple plans that grow with your catalog.</span></Link>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-black/[.06] bg-white/95 backdrop-blur" onMouseLeave={() => setOpen(null)}>
      <div className="mx-auto flex h-[72px] max-w-[1480px] items-center justify-between px-5 md:h-[88px] md:px-10">
        <Link href="/" aria-label="AisleAI home"><Logo /></Link>
        <nav className="hidden items-center gap-1 xl:flex">
          {nav.map((n) => (
            <button key={n} onMouseEnter={() => setOpen(n)} onFocus={() => setOpen(n)} onClick={() => setOpen(open === n ? null : n)}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[18px] font-medium tracking-tight hover:bg-black/[.04]" aria-expanded={open === n}>
              {n}<ChevronDown size={16} className={`transition ${open === n ? "rotate-180" : ""}`} />
            </button>
          ))}
          <Link href="/pricing" className="rounded-full px-4 py-2 text-[18px] font-medium tracking-tight hover:bg-black/[.04]">Pricing</Link>
        </nav>
        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/sign-in" className="px-4 py-2 text-[18px] font-medium text-brand">Sign in</Link>
          <Link href="/sign-up" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-[18px] font-medium text-white transition hover:bg-[#004a9c]">Get started <span aria-hidden>↗</span></Link>
        </div>
        <button className="xl:hidden" onClick={() => setMobile(!mobile)} aria-label="Menu">{mobile ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full hidden justify-center border-b border-black/[.06] bg-white pb-8 pt-4 shadow-xl xl:flex" onMouseEnter={() => setOpen(open)}>
          <Menu_ k={open as any} />
        </div>
      )}
      {mobile && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t bg-white px-5 pb-8 xl:hidden">
          {[["Products", "/platform"], ["Industries", "/industries/b2c"], ["Customers", "/customers"], ["Resources", "/resources"], ["About", "/about"], ["Pricing", "/pricing"]].map(([t, h]) => (
            <Link key={t} href={h} onClick={() => setMobile(false)} className="block border-b border-black/[.06] py-4 text-[22px] font-medium">{t}</Link>
          ))}
          <div className="mt-6 flex gap-3">
            <Link href="/sign-in" className="flex-1 rounded-full border border-brand py-3.5 text-center text-lg font-medium text-brand">Sign in</Link>
            <Link href="/sign-up" className="flex-1 rounded-full bg-brand py-3.5 text-center text-lg font-medium text-white">Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
