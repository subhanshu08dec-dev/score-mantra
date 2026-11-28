// TEMPORARY diagnostic: shows which Supabase setting NAMES exist (never values). Remove after setup.
export const dynamic = "force-dynamic";

export function GET() {
  const names = Object.keys(process.env).filter((k) => k.toUpperCase().includes("SUPABASE"));
  const env = process.env as Record<string, string | undefined>;
  const look = (k: string) => {
    const v = env[k];
    if (!v) return "missing";
    if (k.endsWith("_URL")) return /^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(v.trim()) ? "ok" : "present but unusual format";
    return v.trim().startsWith("sb_publishable_") || v.trim().startsWith("eyJ") ? "ok" : "present but unusual format";
  };
  return Response.json({
    vercelEnv: process.env.VERCEL_ENV ?? null,
    supabaseSettingNamesFound: names,
    NEXT_PUBLIC_SUPABASE_URL: look("NEXT_PUBLIC_SUPABASE_URL"),
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: look("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"),
  });
}
