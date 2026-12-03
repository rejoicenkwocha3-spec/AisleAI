"use client";
import { useEffect, useState } from "react";
const frames = [
  { tag: "Isolating tokens within query", q: "good grip", label: "Attribute isolation", n: 15, line: "Product attributes associated with" },
  { tag: "Reading shopper intent", q: "gift for a trail runner", label: "Intent match", n: 22, line: "Products ranked for the intent" },
  { tag: "Weighing catalog signals", q: "waterproof, under $120", label: "Constraint filter", n: 9, line: "Products satisfying both constraints" },
];
export default function HeroPanel() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % frames.length), 3600); return () => clearInterval(t); }, []);
  const f = frames[i];
  return (
    <div className="relative mt-14 overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#2f6bd0,#0b3f9c_60%,#0a2f80)] p-6 text-white md:mt-20 md:min-h-[430px] md:p-12">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(circle_at_20%_20%,#7fb0ff,transparent_45%)]" />
      <div className="relative grid gap-10 md:grid-cols-2">
        <div className="flex items-end"><p key={f.tag} className="rise font-mono text-[20px] uppercase leading-snug tracking-wider text-white/50 md:text-[30px]">{f.tag}</p></div>
        <div key={i} className="rise">
          <p className="font-mono text-[13px] uppercase tracking-wider text-white/65 md:text-[16px]">{f.label} <span className="ml-4 text-[#7fd0ff]">{f.n} results found</span></p>
          <p className="mt-4 text-[30px] font-medium leading-tight tracking-tightest md:text-[48px]">{f.line} <span className="text-[#8cd0ff]">‘{f.q}’</span> :</p>
          <div className="mt-8 grid grid-cols-4 gap-3">{Array.from({ length: 4 }).map((_, k) => (<div key={k} className="aspect-square rounded-xl bg-white/15" style={{ animation: `rise .6s ${k * 0.1}s both` }} />))}</div>
        </div>
      </div>
    </div>
  );
}
