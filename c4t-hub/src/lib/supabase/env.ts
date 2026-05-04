/** Returns null when public Supabase env vars are unset (e.g. before .env.local exists). */
export function tryGetPublicSupabaseEnv(): {
  url: string;
  anonKey: string;
} | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

/** Throws if public Supabase env vars are missing (fail fast at runtime). */
export function getPublicSupabaseEnv(): { url: string; anonKey: string } {
  const env = tryGetPublicSupabaseEnv();
  if (!env) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Add them to .env.local (and Vercel env).",
    );
  }
  return env;
}
