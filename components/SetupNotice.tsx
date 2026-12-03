export default function SetupNotice() {
  return (<div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-900"><b>Database setup required.</b> Run <code className="rounded bg-white px-1">supabase/001_aisleai.sql</code> once in your Supabase SQL Editor to create the AisleAI tables, then refresh.</div>);
}
