"use client";
import Link from "next/link";
import { useState } from "react";
import { LogoMark } from "./Logo";
export default function Banner() {
  const [shown, setShown] = useState(true);
  if (!shown) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 bg-[linear-gradient(90deg,#0057B8_0%,#3b5be0_55%,#9a46d0_100%)] px-5 py-4 text-white md:gap-8 md:px-10">
      <span className="hidden rounded-xl bg-white p-2 md:block"><LogoMark className="h-8 w-auto" /></span>
      <p className="flex-1 text-[15px] leading-snug md:text-[22px]"><b className="font-semibold">Introducing Commerce AEO:</b> Convert visibility on answer engines (like ChatGPT) into measurable revenue</p>
      <Link href="/products/commerce-aeo" className="whitespace-nowrap rounded-full bg-white px-6 py-3 text-[16px] font-medium text-ink md:px-8 md:text-[20px]">Learn More</Link>
      <button onClick={() => setShown(false)} aria-label="Dismiss" className="self-start text-2xl leading-none md:self-center">×</button>
    </div>
  );
}
