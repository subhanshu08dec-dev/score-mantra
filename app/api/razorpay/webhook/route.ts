import { NextResponse } from "next/server";
import { fulfilOrder, type OrderRow } from "@/lib/orders";
import { verifyWebhookSignature } from "@/lib/razorpay";
import { getRazorpayKeys } from "@/lib/settings";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

/**
 * Backup confirmation from Razorpay's servers (works even if the student closes the browser
 * right after paying). Configure in Razorpay → Webhooks with events: payment.captured, order.paid.
 */
export async function POST(request: Request) {
  const raw = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";
  const keys = await getRazorpayKeys();
  if (!keys?.webhookSecret || !verifyWebhookSignature(keys.webhookSecret, raw, signature)) {
    return NextResponse.json({ error: "invalid signature" }, { status: 400 });
  }

  type Payload = {
    event?: string;
    payload?: { payment?: { entity?: { id?: string; order_id?: string; amount?: number; status?: string } } };
  };
  const evt = JSON.parse(raw) as Payload;
  if (evt.event !== "payment.captured" && evt.event !== "order.paid") return NextResponse.json({ ok: true });

  const p = evt.payload?.payment?.entity;
  if (!p?.order_id || !p.id) return NextResponse.json({ ok: true });

  const admin = createAdminClient();
  const { data: order } = await admin
    .from("orders")
    .select("id, user_id, amount, status, book_slugs, razorpay_order_id")
    .eq("razorpay_order_id", p.order_id)
    .maybeSingle();
  if (!order) return NextResponse.json({ ok: true });
  if (p.amount !== (order.amount as number) * 100) {
    console.error("[webhook] amount mismatch", p.order_id);
    return NextResponse.json({ ok: true });
  }

  await fulfilOrder(admin, order as OrderRow, p.id);
  return NextResponse.json({ ok: true });
}
