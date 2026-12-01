import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { findBook, priceCart } from "@/lib/catalog";
import { getCatalog } from "@/lib/data";
import { fulfilOrder } from "@/lib/orders";
import { checkTeamPasscode, clearFails, recordFail, tooManyTries } from "@/lib/team";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Team access: the right passcode unlocks the cart's books with no payment. Logged-in users only. */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return fail("Please log in first.", 401);
  if (!hasAdminKey()) return fail("Not available yet.", 503);

  if (tooManyTries(user.id)) return fail("Too many wrong tries. Please wait 15 minutes.", 429);

  const body = (await request.json().catch(() => ({}))) as { items?: unknown; code?: unknown; check?: unknown };
  const code = typeof body.code === "string" ? body.code.trim().slice(0, 100) : "";
  const items = Array.isArray(body.items) ? body.items.filter((s): s is string => typeof s === "string").slice(0, 50) : [];

  if (!(await checkTeamPasscode(code))) {
    recordFail(user.id);
    return fail("That code isn't valid.", 403);
  }
  clearFails(user.id);
  if (body.check === true) return NextResponse.json({ ok: true });
  if (items.length === 0) return fail("Your cart is empty.");

  const catalog = await getCatalog();
  const summary = priceCart(catalog, items);
  const admin = createAdminClient();

  const { data: owned } = await admin.from("purchases").select("book_slug").eq("user_id", user.id).in("book_slug", summary.books);
  const have = new Set((owned ?? []).map((o) => o.book_slug as string));
  const wanted = summary.books.filter((s) => !have.has(s));
  if (wanted.length === 0) return fail("You already have these books in My Purchases.");

  const { data: rows } = await admin.from("books").select("slug, pdf_path, published").in("slug", wanted);
  const ready = new Set((rows ?? []).filter((r) => r.published && r.pdf_path).map((r) => r.slug as string));
  const notReady = wanted.filter((s) => !ready.has(s));
  if (notReady.length) {
    return fail(`PDF not uploaded yet: ${notReady.map((s) => findBook(catalog, s)?.title ?? s).join(", ")}.`);
  }

  const { data: order, error } = await admin
    .from("orders")
    .insert({ user_id: user.id, email: user.email, name: user.name, items, book_slugs: wanted, amount: 0, status: "created" })
    .select("id, user_id, amount, status, book_slugs, razorpay_order_id")
    .single();
  if (error || !order) return fail("Could not unlock. Please try again.", 500);

  try {
    await fulfilOrder(admin, order, "TEAM-ACCESS");
  } catch {
    return fail("Could not unlock. Please try again.", 500);
  }
  return NextResponse.json({ ok: true, count: wanted.length });
}
