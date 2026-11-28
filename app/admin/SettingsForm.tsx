"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { saveRazorpaySettings } from "./actions";

const input =
  "h-11 w-full rounded-xl border border-line bg-white/[0.03] px-3.5 font-mono text-sm text-text placeholder:font-sans placeholder:text-faint focus:border-brand/60 focus:outline-none";

export function SettingsForm({
  status,
  webhookUrl,
}: {
  status: { keyId: string; mode: string; hasSecret: boolean; hasWebhook: boolean };
  webhookUrl: string;
}) {
  const router = useRouter();
  const [keyId, setKeyId] = useState("");
  const [keySecret, setKeySecret] = useState("");
  const [webhookSecret, setWebhookSecret] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const res = await saveRazorpaySettings({ keyId, keySecret, webhookSecret });
    setBusy(false);
    if (res.ok) {
      setKeyId("");
      setKeySecret("");
      setWebhookSecret("");
      setMsg({ ok: true, text: "Saved securely." });
      router.refresh();
    } else setMsg({ ok: false, text: res.error ?? "Could not save." });
  }

  const row = (label: string, ok: boolean, value?: string) => (
    <div className="flex items-center justify-between gap-3 py-2 text-sm">
      <span className="text-muted">{label}</span>
      <span className={ok ? "font-semibold text-green-300" : "text-faint"}>{ok ? value || "✓ Saved" : "Not set"}</span>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <h2 className="text-lg font-bold">Razorpay payments</h2>
        <div className="mt-4 divide-y divide-line rounded-card border border-line bg-white/[0.02] px-4">
          {row("Mode", Boolean(status.mode), status.mode === "LIVE" ? "🟢 LIVE (real money)" : "🟡 TEST (no real money)")}
          {row("Key ID", Boolean(status.keyId), status.keyId)}
          {row("Key Secret", status.hasSecret)}
          {row("Webhook Secret", status.hasWebhook)}
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold">Key ID</span>
            <input className={`${input} mt-1.5`} value={keyId} onChange={(e) => setKeyId(e.target.value)} placeholder="rzp_test_xxxxxxxx" autoComplete="off" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Key Secret</span>
            <input className={`${input} mt-1.5`} type="password" value={keySecret} onChange={(e) => setKeySecret(e.target.value)} placeholder="Paste key secret" autoComplete="off" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Webhook Secret</span>
            <input className={`${input} mt-1.5`} type="password" value={webhookSecret} onChange={(e) => setWebhookSecret(e.target.value)} placeholder="The secret you typed in Razorpay → Webhooks" autoComplete="off" />
          </label>
          <p className="text-xs text-faint">Leave a box empty to keep the value already saved. Secrets are never shown again after saving.</p>
          {msg && <p className={`text-sm ${msg.ok ? "text-green-300" : "text-red-300"}`}>{msg.text}</p>}
          <button type="submit" disabled={busy} className="h-12 cursor-pointer rounded-xl bg-brand px-8 font-bold text-ink hover:bg-brand-strong disabled:opacity-70">
            {busy ? "Saving…" : "Save keys"}
          </button>
        </form>
      </div>

      <div className="rounded-card border border-line bg-white/[0.02] p-5 text-sm leading-relaxed text-muted">
        <p className="font-semibold text-text">Where to find these</p>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Razorpay Dashboard → Account &amp; Settings → API Keys → Generate Key. Copy Key ID and Key Secret.</li>
          <li>
            Razorpay → Webhooks → Add New Webhook. URL:
            <code className="mt-1 block break-all rounded-lg bg-black/40 px-2 py-1 text-xs text-brand">{webhookUrl}</code>
            Type any strong secret, tick <b>payment.captured</b> and <b>order.paid</b>, save, then paste the same secret here.
          </li>
          <li>Start with TEST keys. Switch to LIVE keys only after Razorpay approves your KYC.</li>
        </ol>
      </div>
    </div>
  );
}
