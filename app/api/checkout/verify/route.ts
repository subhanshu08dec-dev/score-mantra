import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { fulfilOrder, type OrderRow } from "@/lib/orders";
import { fetchRazorpayPayment, verifyCheckoutSignature } from "@/lib/razorpay";
import { getRazorpayKeys } from "@/lib/settings";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Called by the browser right after Razorpay says "paid". We double-check everything on the server. */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return fail("Please log in again.", 401);

  const b = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const orderId = String(b.razorpay_order_id ?? "");
  const paymentId = String(b.razorpay_payment_id ?? "");
  const signature = String(b.razorpay_signature ?? "");
  if (!orderId || !paymentId || !signature) return fail("Missing payment details.");

  const keys = await getRazorpayKeys();
  if (!keys) return fail("Payments are not set up.", 503);
  if (!verifyCheckoutSignature(keys, orderId, paymentId, signature)) return fail("Payment could not be verified.");

  const admin = createAdminClient();
  const { data: order } = await admin
    .from("orders")
    .select("id, user_id, amount, status, book_slugs, razorpay_order_id")
    .eq("razorpay_order_id", orderId)
    .maybeSingle();
  if (!order || order.user_id !== user.id) return fail("Order not found.", 404);

  // Confirm with Razorpay that the money was really received for this order
  const payment = await fetchRazorpayPayment(keys, paymentId);
  const okStatus = payment && (payment.status === "captured" || payment.status === "authorized");
  if (!payment || !okStatus || payment.order_id !== orderId || payment.amount !== (order.amount as number) * 100) {
    return fail("Payment is not confirmed yet. If money was deducted, it will reflect shortly.", 409);
  }

  await fulfilOrder(admin, order as OrderRow, paymentId);
  return NextResponse.json({ ok: true });
}
