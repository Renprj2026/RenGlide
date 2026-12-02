import { checkSupabaseConnection } from "@/lib/supabase/check";
import { Suspense } from "react";
async function SupabaseStatus() {
  const result = await checkSupabaseConnection();
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 px-8 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">Renglide</p>
      <h1 className="text-4xl font-semibold">Supabase connection</h1>
      <p className={result.connected ? "text-xl text-emerald-600" : "text-xl text-red-600"}>
        {result.connected ? "Connected" : "Connection needs attention"}
      </p>
      <p>{result.message}</p>
      <p className="text-sm text-zinc-500">This checks API access. Table access depends on your database permissions and policies.</p>
      <a href="/supabase" className="w-fit rounded-lg bg-emerald-700 px-5 py-3 text-white">Check again</a>
    </main>
  );
}

export default function SupabasePage() {
  return (
    <Suspense fallback={<p className="p-8">Checking Supabase connection...</p>}>
      <SupabaseStatus />
    </Suspense>
  );
}