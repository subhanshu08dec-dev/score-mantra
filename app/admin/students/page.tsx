import Link from "next/link";
import { sampleCatalog } from "@/lib/catalog";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { StudentActions } from "../StudentActions";

export const dynamic = "force-dynamic";
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Row = { user_id: string; name: string | null; email: string | null; amount: number; book_slugs: string[]; paid_at: string | null };

export default async function AdminStudents() {
  if (!hasAdminKey()) return <p className="text-muted">Add the secret key to see students.</p>;
  const admin = createAdminClient();
  const [{ data: paid }, { data: books }, { data: admins }] = await Promise.all([
    admin.from("orders").select("user_id, name, email, amount, book_slugs, paid_at").eq("status", "paid").gt("amount", 0).order("paid_at", { ascending: false }),
    admin.from("books").select("slug, title"),
    admin.from("admins").select("user_id"),
  ]);
  const title = new Map<string, string>(sampleCatalog.books.map((b) => [b.slug, b.title]));
  (books ?? []).forEach((b) => title.set(b.slug as string, b.title as string));
  const adminIds = new Set((admins ?? []).map((a) => a.user_id as string));

  const byUser = new Map<string, { name: string; email: string; total: number; orders: number; last: string | null; slugs: Set<string> }>();
  for (const o of (paid ?? []) as Row[]) {
    const s = byUser.get(o.user_id) ?? { name: "", email: "", total: 0, orders: 0, last: null, slugs: new Set<string>() };
    s.name ||= o.name ?? "";
    s.email ||= o.email ?? "";
    s.total += o.amount;
    s.orders += 1;
    s.last ??= o.paid_at;
    (o.book_slugs ?? []).forEach((x) => s.slugs.add(x));
    byUser.set(o.user_id, s);
  }
  const list = [...byUser.entries()];

  return (
    <div>
      <Link href="/admin" className="text-sm text-muted hover:text-text">
        ← Overview
      </Link>
      <h2 className="mt-2 text-lg font-bold">Paying students ({list.length})</h2>
      <p className="mt-1 text-sm text-muted">
        Everyone who has paid, with the books they own. Use these buttons to remove your own test purchases. Sales totals update
        straight away.
      </p>

      {list.length === 0 ? (
        <p className="mt-6 text-muted">No paying students yet.</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {list.map(([id, s]) => (
            <li key={id} className="rounded-card border border-line bg-white/[0.02] p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold">
                    {s.name || "Student"}{" "}
                    {adminIds.has(id) && <span className="ml-1 rounded bg-brand/20 px-1.5 py-0.5 text-[10px] font-bold uppercase text-brand">Admin</span>}
                  </p>
                  <p className="break-all text-xs text-faint">{s.email}</p>
                  <p className="mt-1 text-xs text-muted">
                    {s.orders} paid order{s.orders > 1 ? "s" : ""} · {rupees(s.total)}
                    {s.last ? ` · last ${new Date(s.last).toLocaleDateString("en-IN", { dateStyle: "medium" })}` : ""}
                  </p>
                </div>
                <StudentActions userId={id} label={s.email || s.name || "this student"} isAdmin={adminIds.has(id)} />
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[...s.slugs].map((slug) => (
                  <span key={slug} className="rounded-md bg-white/[0.06] px-2 py-1 text-xs text-muted">
                    {title.get(slug) ?? slug}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
