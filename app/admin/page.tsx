import Link from "next/link";
import { LiveNow } from "./LiveNow";
import { ManualSales } from "./ManualSales";
import { getManualSales } from "@/lib/manualSales";
import { OrdersTable } from "./OrdersTable";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default async function AdminOverview() {
  if (!hasAdminKey()) return <p className="text-muted">Add the secret key to see sales.</p>;
  const admin = createAdminClient();

  const [{ data: paid }, { count: bookCount }, { data: recent }] = await Promise.all([
    // Free team-code unlocks have amount 0 and are not sales, so they are left out of every number here.
    admin.from("orders").select("amount, user_id, paid_at").eq("status", "paid").gt("amount", 0),
    admin.from("books").select("id", { count: "exact", head: true }),
    admin
      .from("orders")
      .select("id, name, email, amount, status, created_at, book_slugs")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const manual = await getManualSales(admin);
  const orders = paid ?? [];
  const manualTotal = manual.reduce((s, m) => s + m.amount, 0);
  const total = orders.reduce((s, o) => s + (o.amount as number), 0) + manualTotal;
  const students = new Set(orders.map((o) => o.user_id)).size;
  const since = Date.now() - 30 * 24 * 3600 * 1000;
  const last30 = orders
    .filter((o) => o.paid_at && new Date(o.paid_at as string).getTime() > since)
    .reduce((s, o) => s + (o.amount as number), 0) +
    manual.filter((m) => new Date(m.date).getTime() > since).reduce((s, m) => s + m.amount, 0);

  const stats: { label: string; value: string; href?: string }[] = [
    { label: "Total sales", value: rupees(total) },
    { label: "Last 30 days", value: rupees(last30) },
    { label: "Paid orders", value: String(orders.length) },
    { label: "Paying students", value: String(students), href: "/admin/students" },
    { label: "Books in store", value: String(bookCount ?? 0) },
  ];

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <LiveNow />
        {stats.map((s) =>
          s.href ? (
            <Link key={s.label} href={s.href} className="rounded-card border border-brand/40 bg-brand/[0.06] p-4 transition hover:bg-brand/10 sm:p-5">
              <p className="text-xs uppercase tracking-[0.15em] text-faint">{s.label}</p>
              <p className="mt-2 text-2xl font-extrabold sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-sm font-semibold text-brand">View →</p>
            </Link>
          ) : (
            <div key={s.label} className="rounded-card border border-line bg-white/[0.02] p-4 sm:p-5">
              <p className="text-xs uppercase tracking-[0.15em] text-faint">{s.label}</p>
              <p className="mt-2 text-2xl font-extrabold sm:text-3xl">{s.value}</p>
            </div>
          ),
        )}
      </div>

      <ManualSales list={manual} />

      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Recent orders</h2>
          <Link href="/admin/orders" className="text-sm text-brand hover:underline">
            View all
          </Link>
        </div>
        <OrdersTable rows={recent ?? []} />
      </div>
    </div>
  );
}
