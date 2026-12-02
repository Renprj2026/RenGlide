export async function checkSupabaseConnection() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { connected: false, message: "Supabase configuration is missing." };
  try {
    const response = await fetch(new URL("/auth/v1/settings", url), {
      headers: { apikey: key },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    return {
      connected: response.ok,
      message: response.ok
        ? "Supabase is reachable and accepts your publishable key."
        : `Supabase returned HTTP ${response.status}. Check the project settings.`,
    };
  } catch {
    return { connected: false, message: "Could not reach Supabase. Check your network and project status." };
  }
}
