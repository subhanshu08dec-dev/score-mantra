import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";

const KEY = "team_passcode_hash";

/** Turns a passcode into "salt:hash". Only this hash is stored, never the passcode itself. */
export function hashPasscode(passcode: string): string {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(passcode, salt, 32).toString("hex")}`;
}

export async function checkTeamPasscode(passcode: string): Promise<boolean> {
  const { data } = await createAdminClient().from("settings").select("value").eq("key", KEY).maybeSingle();
  const stored = data?.value as string | undefined;
  if (!stored || !passcode) return false;
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const a = Buffer.from(hash, "hex");
  const b = scryptSync(passcode, salt, 32);
  return a.length === b.length && timingSafeEqual(a, b);
}

// Best-effort brute-force guard: 5 wrong tries per person per 15 minutes.
const fails = new Map<string, { n: number; until: number }>();
export function tooManyTries(id: string): boolean {
  const f = fails.get(id);
  return Boolean(f && f.until > Date.now() && f.n >= 5);
}
export function recordFail(id: string) {
  const f = fails.get(id);
  fails.set(id, f && f.until > Date.now() ? { n: f.n + 1, until: f.until } : { n: 1, until: Date.now() + 15 * 60_000 });
}
export function clearFails(id: string) {
  fails.delete(id);
}
