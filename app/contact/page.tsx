import Shell from "@/components/Shell";
import { PageHero, wrap } from "@/components/Bits";
export const metadata = { title: "Contact" };
export default function Page() {
  return (<Shell><PageHero eyebrow="Contact" title="Talk to the AisleAI team" sub="Questions about plans, security or integrations? Create a workspace and use Support inside the dashboard, and we'll reply to your account email." cta /><div className={wrap} /></Shell>);
}
