"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
const field = "w-full rounded-xl border border-black/15 bg-white px-4 py-3 outline-none focus:border-brand";
export default function Settings() {
  const sb = supabaseBrowser();
  const [name, setName] = useState(""); const [company, setCompany] = useState(""); const [email, setEmail] = useState("");
  const [pw, setPw] = useState(""); const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { sb.auth.getUser().then(({ data }) => { setEmail(data.user?.email ?? ""); setName(data.user?.user_metadata?.full_name ?? ""); }); sb.from("aisle_profiles").select("full_name,company").maybeSingle().then(({ data }) => { if (data) { setName(data.full_name ?? ""); setCompany(data.company ?? ""); } }); /* eslint-disable-next-line */ }, []);
  async function save(e: React.FormEvent) { e.preventDefault(); const { error } = await sb.rpc("aisle_update_profile", { p_name: name, p_company: company }); await sb.auth.updateUser({ data: { full_name: name } }); setMsg(error ? error.message : "Profile saved."); }
  async function changePw(e: React.FormEvent) { e.preventDefault(); if (pw.length < 8) return setMsg("Password must be at least 8 characters."); const { error } = await sb.auth.updateUser({ password: pw }); setMsg(error ? error.message : "Password updated."); setPw(""); }
  return (
    <div className="mx-auto max-w-[640px]">
      <h1 className="text-[38px] font-medium tracking-tightest">Settings</h1>
      {msg && <p role="status" className="mt-4 rounded-xl bg-white px-4 py-3 text-sm shadow-sm">{msg}</p>}
      <form onSubmit={save} className="mt-6 space-y-3 rounded-2xl bg-white p-6 shadow-sm"><h2 className="text-lg font-medium">Profile</h2><input className={`${field} bg-black/5`} value={email} disabled /><input className={field} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} /><input className={field} placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} /><button className="rounded-full bg-brand px-6 py-2.5 font-medium text-white">Save</button></form>
      <form onSubmit={changePw} className="mt-5 space-y-3 rounded-2xl bg-white p-6 shadow-sm"><h2 className="text-lg font-medium">Change password</h2><input className={field} type="password" placeholder="New password (8+ characters)" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" /><button className="rounded-full bg-ink px-6 py-2.5 font-medium text-white">Update password</button></form>
    </div>
  );
}
