import { createClient } from "@/lib/supabase/server";

export type CurrentUser = { id: string; email: string; name: string };

/** The logged-in student (verified on the server), or null. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    const c = data?.claims as Record<string, unknown> | undefined;
    if (!c?.sub) return null;
    const meta = (c.user_metadata ?? {}) as Record<string, unknown>;
    const email = String(c.email ?? "");
    return {
      id: String(c.sub),
      email,
      name: String(meta.full_name || meta.name || email.split("@")[0] || "Student"),
    };
  } catch {
    return null;
  }
}

/** True if the logged-in user is listed in the admins table. */
export async function isAdmin(): Promise<boolean> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("is_admin");
    return !error && data === true;
  } catch {
    return false;
  }
}
