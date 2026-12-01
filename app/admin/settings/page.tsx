import { headers } from "next/headers";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { SettingsForm } from "../SettingsForm";

export default async function AdminSettings() {
  if (!hasAdminKey()) return <p className="text-muted">Add the secret key first.</p>;
  const { data } = await createAdminClient().from("settings").select("key, value, updated_at");
  const map = Object.fromEntries((data ?? []).map((r) => [r.key as string, r.value as string]));
  const keyId = map.razorpay_key_id ?? "";
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "scoremantra.net";
  const proto = h.get("x-forwarded-proto") ?? "https";

  return (
    <SettingsForm
      status={{
        keyId: keyId ? `${keyId.slice(0, 12)}…${keyId.slice(-4)}` : "",
        mode: keyId.startsWith("rzp_live_") ? "LIVE" : keyId.startsWith("rzp_test_") ? "TEST" : "",
        hasSecret: Boolean(map.razorpay_key_secret),
        hasWebhook: Boolean(map.razorpay_webhook_secret),
        hasTeamPasscode: Boolean(map.team_passcode_hash),
      }}
      webhookUrl={`${proto}://${host}/api/razorpay/webhook`}
    />
  );
}
