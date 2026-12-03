export function LogoMark({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden>
      <defs>
        <linearGradient id="lgA" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="112" y2="0"><stop offset="0" stopColor="#3b6df0" /><stop offset=".42" stopColor="#4a7cf5" /><stop offset=".6" stopColor="#8a55d0" /><stop offset=".82" stopColor="#d97a8c" /><stop offset="1" stopColor="#f68b6c" /></linearGradient>
        <linearGradient id="lgD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b6df0" /><stop offset="1" stopColor="#7a46c8" /></linearGradient>
      </defs>
      <path d="M14 86 C30 80 38 50 48 28 C55 12 70 8 79 24 L106 80" fill="none" stroke="url(#lgA)" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="57" cy="76" r="13" fill="url(#lgD)" />
    </svg>
  );
}
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="text-[28px] font-semibold tracking-tightest text-ink">AisleAI</span>
    </span>
  );
}
