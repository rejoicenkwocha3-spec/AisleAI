"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

type Mode = "sign-in" | "sign-up" | "forgot" | "reset";
const copy = {
  "sign-in": { title: "Welcome back", sub: "Sign in to your AisleAI workspace.", btn: "Sign in" },
  "sign-up": { title: "Get started with AisleAI", sub: "Create your workspace and run your first discovery audit today.", btn: "Create account" },
  forgot: { title: "Reset your password", sub: "We'll email you a secure link to choose a new one.", btn: "Send reset link" },
  reset: { title: "Choose a new password", sub: "Use at least 8 characters.", btn: "Update password" },
};

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(params.get("error"));
  const [ok, setOk] = useState<string | null>(null);
  const site = typeof window !== "undefined" ? window.location.origin : "";
  const c = copy[mode];

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(null); setOk(null);
    if (mode !== "reset" && !/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.");
    if ((mode === "sign-up" || mode === "reset") && password.length < 8) return setErr("Password must be at least 8 characters.");
    if (mode === "sign-in" && !password) return setErr("Enter your password.");
    setBusy(true);
    const sb = supabaseBrowser();
    try {
      if (mode === "sign-in") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(params.get("next") || "/dashboard"); router.refresh();
      } else if (mode === "sign-up") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${site}/auth/callback` } });
        if (error) throw error;
        if (data.session) { router.replace("/dashboard"); router.refresh(); }
        else if (data.user && data.user.identities?.length === 0) setErr("An account with this email already exists. Try signing in.");
        else setOk("Account created. Check your inbox for a confirmation link, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${site}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setOk("If an account exists for that email, a reset link is on its way.");
      } else {
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error;
        router.replace("/dashboard"); router.refresh();
      }
    } catch (x: any) {
      const m = String(x?.message ?? "Something went wrong.");
      setErr(/not confirmed/i.test(m) ? "Please confirm your email first. Check your inbox for the link we sent." : /invalid login/i.test(m) ? "Incorrect email or password." : m);
    } finally { setBusy(false); }
  }

  const input = "w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[17px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";
  return (
    <div className="mx-auto w-full max-w-[460px] rounded-card border border-black/10 bg-white p-8 shadow-[0_20px_60px_-30px_rgba(0,87,184,.35)] md:p-10">
      <h1 className="text-[34px] font-medium leading-tight tracking-tightest">{c.title}</h1>
      <p className="mt-2 text-[17px] text-black/60">{c.sub}</p>
      <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
        {mode === "sign-up" && (<label className="block"><span className="mb-1.5 block text-sm font-medium">Full name</span><input className={input} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ada Lovelace" /></label>)}
        {mode !== "reset" && (<label className="block"><span className="mb-1.5 block text-sm font-medium">Work email</span><input className={input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@company.com" /></label>)}
        {mode !== "forgot" && (<label className="block"><span className="mb-1.5 flex justify-between text-sm font-medium">Password{mode === "sign-in" && <Link href="/forgot-password" className="font-normal text-brand">Forgot?</Link>}</span><input className={input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "sign-in" ? "current-password" : "new-password"} placeholder="••••••••" /></label>)}
        {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
        {ok && <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{ok}</p>}
        <button disabled={busy} className="w-full rounded-full bg-brand px-6 py-3.5 text-[17px] font-medium text-white transition hover:bg-[#004a9c] disabled:opacity-60">{busy ? "Please wait…" : c.btn}</button>
      </form>
      <p className="mt-6 text-center text-[15px] text-black/60">
        {mode === "sign-in" && <>New to AisleAI? <Link className="text-brand" href="/sign-up">Get started</Link></>}
        {mode === "sign-up" && <>Already have an account? <Link className="text-brand" href="/sign-in">Sign in</Link></>}
        {(mode === "forgot" || mode === "reset") && <Link className="text-brand" href="/sign-in">Back to sign in</Link>}
      </p>
    </div>
  );
}
