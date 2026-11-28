import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Google sign-in returns here. Exchanges the one-time code for a session. */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  let next = searchParams.get("next") ?? "/my-purchases";
  if (!next.startsWith("/") || next.startsWith("//")) next = "/my-purchases";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${next}`);
  }
  return NextResponse.redirect(`${origin}/login?error=google`);
}
