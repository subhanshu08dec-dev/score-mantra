import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getCurrentUser, isAdmin } from "@/lib/auth";
import { hasAdminKey } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Dashboard", robots: { index: false, follow: false } };

const tabs = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/books", label: "Books" },
  { href: "/admin/combos", label: "Combos" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/settings", label: "Payments" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const [user, admin] = await Promise.all([getCurrentUser(), isAdmin()]);
  if (!user) redirect("/login?next=/admin");
  if (!admin) {
    return (
      <section className="mx-auto max-w-lg px-5 py-24 text-center">
        <h1 className="text-2xl font-bold">Admins only</h1>
        <p className="mt-3 text-muted">
          You are logged in as {user.email}, which is not an admin account. Run the &quot;make yourself admin&quot; step
          from the setup guide with this email.
        </p>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">Score Mantra</p>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Admin Dashboard</h1>
          </div>
          <p className="text-xs text-faint">{user.email}</p>
        </div>
        <nav className="mt-6 flex gap-1 overflow-x-auto rounded-xl border border-line bg-white/[0.02] p-1">
          {tabs.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold text-muted transition hover:bg-white/[0.06] hover:text-text"
            >
              {t.label}
            </Link>
          ))}
        </nav>
        {!hasAdminKey() && (
          <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            Setup needed: add <code>SUPABASE_SECRET_KEY</code> in Vercel → Settings → Environment Variables, then
            redeploy. Sales, orders and payments need it.
          </p>
        )}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
