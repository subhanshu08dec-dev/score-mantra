import { createAdminClient } from "@/lib/supabase/admin";

export type RazorpayKeys = { keyId: string; keySecret: string; webhookSecret: string };

/** Reads Razorpay keys from the private settings table (server only). */
export async function getRazorpayKeys(): Promise<RazorpayKeys | null> {
  const admin = createAdminClient();
  const { data } = await admin
    .from("settings")
    .select("key, value")
    .in("key", ["razorpay_key_id", "razorpay_key_secret", "razorpay_webhook_secret"]);
  const map = Object.fromEntries((data ?? []).map((r) => [r.key as string, r.value as string]));
  if (!map.razorpay_key_id || !map.razorpay_key_secret) return null;
  return {
    keyId: map.razorpay_key_id,
    keySecret: map.razorpay_key_secret,
    webhookSecret: map.razorpay_webhook_secret ?? "",
  };
}
