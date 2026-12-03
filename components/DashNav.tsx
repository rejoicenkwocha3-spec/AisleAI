"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const items = [["Overview", "/dashboard"], ["Catalog", "/dashboard/catalog"], ["Search Audit", "/dashboard/audit"], ["Enrichment", "/dashboard/enrich"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];
export default function DashNav() {
  const p = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:px-4 md:pb-0">
      {items.map(([t, h]) => (<Link key={h} href={h} className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-[16px] font-medium ${p === h ? "bg-brand text-white" : "text-black/70 hover:bg-black/5"}`}>{t}</Link>))}
      <form action="/auth/signout" method="post" className="md:hidden"><button className="whitespace-nowrap rounded-xl px-4 py-2.5 text-[16px] text-black/70">Sign out</button></form>
    </nav>
  );
}
