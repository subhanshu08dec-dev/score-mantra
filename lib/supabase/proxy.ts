import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Pages that need a logged-in student
const PROTECTED = ["/my-purchases", "/reader"];

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  // Never take the whole site down if auth settings are missing.
  if (!url || !key) {
    console.error("[auth] Supabase env vars missing — skipping session refresh");
    return supabaseResponse;
  }

  // New client per request — never store it globally.
  const supabase = createServerClient(
    url,
    key,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers?: Record<string, string>) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options));
          if (headers) Object.entries(headers).forEach(([k, v]) => supabaseResponse.headers.set(k, v));
        },
      },
    },
  );

  // Do not run code between createServerClient and getClaims().
  let user: unknown = null;
  try {
    const { data } = await supabase.auth.getClaims();
    user = data?.claims ?? null;
  } catch (err) {
    console.error("[auth] getClaims failed", err);
  }

  const path = request.nextUrl.pathname;
  if (!user && PROTECTED.some((p) => path.startsWith(p))) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(path)}`;
    return NextResponse.redirect(url);
  }

  // Return as-is so refreshed cookies reach the browser.
  return supabaseResponse;
}
