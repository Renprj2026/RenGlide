import { checkSupabaseConnection } from "@/lib/supabase/check";
export async function GET() {
  const result = await checkSupabaseConnection();
  return Response.json(result, {
    status: result.connected ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
