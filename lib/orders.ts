// Marks an order paid and unlocks its books. Safe to call more than once.
import type { SupabaseClient } from "@supabase/supabase-js";

export type OrderRow = {
  id: string;
  user_id: string;
  amount: number;
  status: string;
  book_slugs: string[];
  razorpay_order_id: string | null;
};

export async function fulfilOrder(admin: SupabaseClient, order: OrderRow, paymentId: string) {
  if (order.status !== "paid") {
    const { error } = await admin
      .from("orders")
      .update({ status: "paid", razorpay_payment_id: paymentId, paid_at: new Date().toISOString() })
      .eq("id", order.id)
      .neq("status", "paid");
    if (error) throw error;
  }
  const rows = order.book_slugs.map((slug) => ({ user_id: order.user_id, book_slug: slug, order_id: order.id }));
  if (rows.length) {
    const { error } = await admin.from("purchases").upsert(rows, { onConflict: "user_id,book_slug", ignoreDuplicates: true });
    if (error) throw error;
  }
}
