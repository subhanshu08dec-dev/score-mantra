import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { OrdersTable } from "../OrdersTable";

export default async function AdminOrders() {
  if (!hasAdminKey()) return <p className="text-muted">Add the secret key to see orders.</p>;
  const { data } = await createAdminClient()
    .from("orders")
    .select("id, name, email, amount, status, created_at, book_slugs")
    .order("created_at", { ascending: false })
    .limit(300);
  return (
    <div>
      <h2 className="text-lg font-bold">All orders</h2>
      <p className="mt-1 text-sm text-muted">
        &quot;created&quot; = payment window opened but not completed. Only &quot;paid&quot; orders unlock books.
      </p>
      <OrdersTable rows={data ?? []} />
    </div>
  );
}
