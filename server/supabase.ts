/** Server-only Supabase REST helper (uses the service role key, never sent to the browser). */
const baseUrl = () => (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const serviceKey = () => process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export const hasSupabase = () => !!baseUrl() && !!serviceKey();
export const storageBase = () => baseUrl() + "/storage/v1";

export async function supabase(route: string, init: RequestInit = {}): Promise<any> {
  const key = serviceKey();
  if (!hasSupabase()) throw new Error("Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  const res = await fetch(baseUrl() + route, {
    ...init,
    headers: {
      apikey: key,
      ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
  const text = await res.text();
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    /* non-JSON error page */
  }
  if (!res.ok) throw new Error(data?.message || data?.error || `Supabase error ${res.status}`);
  return data;
}
