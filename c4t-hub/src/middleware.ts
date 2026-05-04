import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

import { tryGetPublicSupabaseEnv } from "@/lib/supabase/env";

/**
 * Refreshes Supabase Auth session cookies on navigation. Required for reliable
 * server-side auth once you add login. Safe to keep with no users yet.
 */
export async function middleware(request: NextRequest) {
  const env = tryGetPublicSupabaseEnv();
  if (!env) {
    return NextResponse.next({ request });
  }
  const { url, anonKey } = env;

  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  await supabase.auth.getUser();

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
