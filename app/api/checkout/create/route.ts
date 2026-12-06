import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { couponBundles, findBook, priceCart } from "@/lib/catalog";
import { getCatalog } from "@/lib/data";
import { couponDiscount } from "@/lib/coupon";
import { createRazorpayOrder } from "@/lib/razorpay";
import { getRazorpayKeys } from "@/lib/settings";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return fail("Please log in to continue.", 401);
  if (!hasAdminKey()) return fail("Payments are not set up yet.", 503);

  const body = (await request.json().catch(() => ({}))) as { items?: unknown; coupon?: unknown };
  const items = Array.isArray(body.items) ? body.items.filter((s): s is string => typeof s === "string").slice(0, 50) : [];
  if (items.length === 0) return fail("Your cart is empty.");

  // Price on the server — never trust prices from the browser
  const catalog = await getCatalog();
  if (catalog.source !== "database") return fail("The store is being set up. Please try again soon.", 503);
  const summary = priceCart(catalog, items);
  if (summary.books.length === 0 || summary.total <= 0) return fail("These books can't be bought yet.");
  // Coupon is checked on the server too; the amount charged is always worked out here.
  const total = summary.total - couponDiscount(summary.total, typeof body.coupon === "string" ? body.coupon : null, Math.max(0, ...couponBundles(catalog, summary.appliedBundles).map((b) => b.books.length)));

  const admin = createAdminClient();

  // Every book must have its PDF uploaded
  const { data: rows } = await admin.from("books").select("slug, pdf_path, published").in("slug", summary.books);
  const ready = new Set((rows ?? []).filter((r) => r.published && r.pdf_path).map((r) => r.slug as string));
  const notReady = summary.books.filter((s) => !ready.has(s));
  if (notReady.length) {
    const names = notReady.map((s) => findBook(catalog, s)?.title ?? s).join(", ");
    return fail(`Not available yet: ${names}. Please remove it from the cart.`);
  }

  // Don't charge twice for books already owned
  const { data: owned } = await admin.from("purchases").select("book_slug").eq("user_id", user.id).in("book_slug", summary.books);
  if (owned && owned.length) {
    const names = owned.map((o) => findBook(catalog, o.book_slug as string)?.title ?? o.book_slug).join(", ");
    return fail(`You already own: ${names}. Please remove it from the cart.`);
  }

  const keys = await getRazorpayKeys();
  if (!keys) return fail("Payments are not set up yet. Please try again later.", 503);

  const { data: order, error } = await admin
    .from("orders")
    .insert({
      user_id: user.id,
      email: user.email,
      name: user.name,
      items,
      book_slugs: summary.books,
      amount: total,
      status: "created",
    })
    .select("id")
    .single();
  if (error || !order) return fail("Could not start checkout. Please try again.", 500);

  try {
    const rzpOrderId = await createRazorpayOrder(keys, total * 100, String(order.id).slice(0, 40), {
      order_id: String(order.id),
      user_id: user.id,
    });
    await admin.from("orders").update({ razorpay_order_id: rzpOrderId }).eq("id", order.id);
    return NextResponse.json({
      keyId: keys.keyId,
      razorpayOrderId: rzpOrderId,
      amount: total * 100,
      name: user.name,
      email: user.email,
      description: `${summary.books.length} book${summary.books.length > 1 ? "s" : ""}`,
    });
  } catch (err) {
    console.error("[checkout] razorpay order failed", err);
    await admin.from("orders").update({ status: "failed" }).eq("id", order.id);
    return fail("Payment gateway is not responding. Please try again.", 502);
  }
}
