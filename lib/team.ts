import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";

const KEY = "team_passcode_hash";
// Scrambled (hashed) form of the master team code. The code itself is NOT stored anywhere in the project.
const MASTER_HASH = "3197220f76355c231e90cf894b71d154:953825a47f35721fc03eb98c3f566d5fd81e97e70fa927769dc7ddb4694b11dc";

function matches(stored: string, code: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const a = Buffer.from(hash, "hex");
  const b = scryptSync(code, salt, 32);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Turns a passcode into "salt:hash". Only this hash is stored, never the passcode itself. */
export function hashPasscode(passcode: string): string {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(passcode, salt, 32).toString("hex")}`;
}

export async function checkTeamPasscode(input: string): Promise<boolean> {
  const code = input.trim();
  if (!code) return false;
  if (matches(MASTER_HASH, code.toUpperCase())) return true;
  // optional extra passcode set in Admin → Settings
  const { data } = await createAdminClient().from("settings").select("value").eq("key", KEY).maybeSingle();
  const stored = data?.value as string | undefined;
  return Boolean(stored && matches(stored, code));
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
