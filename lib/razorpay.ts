// Razorpay helpers (server only). Uses Razorpay's REST API directly — no extra package.
import { createHmac, timingSafeEqual } from "node:crypto";
import type { RazorpayKeys } from "./settings";

const API = "https://api.razorpay.com/v1";
const auth = (k: RazorpayKeys) => "Basic " + Buffer.from(`${k.keyId}:${k.keySecret}`).toString("base64");

export async function createRazorpayOrder(
  keys: RazorpayKeys,
  amountPaise: number,
  receipt: string,
  notes: Record<string, string>,
) {
  const res = await fetch(`${API}/orders`, {
    method: "POST",
    headers: { Authorization: auth(keys), "Content-Type": "application/json" },
    body: JSON.stringify({ amount: amountPaise, currency: "INR", receipt, notes }),
    cache: "no-store",
  });
  const body = (await res.json().catch(() => ({}))) as { id?: string; error?: { description?: string } };
  if (!res.ok || !body.id) throw new Error(body.error?.description || `Razorpay order failed (${res.status})`);
  return body.id;
}

export async function fetchRazorpayPayment(keys: RazorpayKeys, paymentId: string) {
  const res = await fetch(`${API}/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: auth(keys) },
    cache: "no-store",
  });
  if (!res.ok) return null;
  return (await res.json()) as { id: string; order_id: string; amount: number; status: string; currency: string };
}

export function safeEqualHex(a: string, b: string) {
  const x = Buffer.from(a, "utf8");
  const y = Buffer.from(b, "utf8");
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Checkout signature = HMAC_SHA256(order_id + "|" + payment_id, key_secret) */
export function verifyCheckoutSignature(keys: RazorpayKeys, orderId: string, paymentId: string, signature: string) {
  const expected = createHmac("sha256", keys.keySecret).update(`${orderId}|${paymentId}`).digest("hex");
  return safeEqualHex(expected, signature);
}

/** Webhook signature = HMAC_SHA256(raw_body, webhook_secret) */
export function verifyWebhookSignature(secret: string, rawBody: string, signature: string) {
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqualHex(expected, signature);
}
