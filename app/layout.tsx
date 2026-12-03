import "@fontsource-variable/inter-tight";
import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: { default: "AisleAI | AI Ecommerce Search and Product Discovery", template: "%s | AisleAI" },
  description: "AisleAI is the reasoning engine powering commerce discovery: AI search, browse, recommendations and shopping agents built to grow ecommerce revenue.",
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
