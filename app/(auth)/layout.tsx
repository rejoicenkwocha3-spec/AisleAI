import Link from "next/link";
import Logo from "@/components/Logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[linear-gradient(180deg,#fff,#eef4fd)]">
      <header className="px-6 py-6 md:px-10"><Link href="/"><Logo /></Link></header>
      <main className="flex flex-1 items-start justify-center px-5 pb-16 pt-6 md:items-center">{children}</main>
    </div>
  );
}
