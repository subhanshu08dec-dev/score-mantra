import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BookOpen, Lock } from "@/components/icons";
import { Badge, Button, SlashAccent } from "@/components/ui";
import Image from "next/image";
import Link from "next/link";
import { findBook } from "@/lib/catalog";
import { getCatalog } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "My Purchases",
  description: "Read the Score Mantra e-books you bought, securely inside the website.",
};

type Props = { searchParams: Promise<{ paid?: string }> };

export default async function MyPurchasesPage({ searchParams }: Props) {
  const { paid } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims as Record<string, unknown> | undefined;
  if (!claims) redirect("/login?next=/my-purchases");

  const meta = (claims.user_metadata ?? {}) as Record<string, unknown>;
  const email = String(claims.email ?? "");
  const name = String(meta.full_name || meta.name || email.split("@")[0] || "Student");
  const first = name.split(" ")[0];

  const { data: rows } = await supabase
    .from("purchases")
    .select("book_slug, created_at")
    .eq("user_id", String(claims.sub))
    .order("created_at", { ascending: false });
  const catalog = await getCatalog();
  const purchases = (rows ?? []).map((r) => {
    const slug = r.book_slug as string;
    const b = findBook(catalog, slug);
    return { slug, title: b?.title ?? slug, subject: b?.subject ?? "", cover: b?.cover, date: r.created_at as string };
  });

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-2xl font-extrabold text-ink">
            {first.charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="text-sm text-muted">Welcome back,</p>
            <h1 className="text-[clamp(1.75rem,7vw,2.5rem)] font-extrabold leading-tight tracking-tight">{name}</h1>
            <p className="text-xs text-faint">{email}</p>
          </div>
        </div>

        <div className="mt-10">
          <SlashAccent />
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My <span className="text-brand">Purchases</span>
          </h2>
        </div>

        {paid && (
          <p className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm font-semibold text-green-200">
            🎉 Payment successful! Your books are unlocked below.
          </p>
        )}

        {purchases.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {purchases.map((p) => (
              <Link
                key={p.slug}
                href={`/reader/${p.slug}`}
                className="group flex flex-col rounded-card border border-line bg-white/[0.02] p-3 transition hover:-translate-y-1 hover:border-brand/40 sm:p-4"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface">
                  {p.cover ? (
                    <Image src={p.cover} alt="" fill sizes="(min-width: 1024px) 240px, 45vw" className="object-cover" />
                  ) : (
                    <span className="flex h-full items-center justify-center p-3 text-center font-bold">{p.subject}</span>
                  )}
                </div>
                <p className="mt-3 line-clamp-2 text-sm font-semibold sm:text-base">{p.title}</p>
                <span className="mt-3 inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-brand text-sm font-bold text-ink transition group-hover:bg-brand-strong">
                  <BookOpen className="h-4 w-4" /> Read now
                </span>
              </Link>
            ))}
          </div>
        )}

        {purchases.length === 0 && (
          <div className="mt-6 flex flex-col items-center rounded-card border border-dashed border-line bg-white/[0.02] px-6 py-14 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-white/[0.03]">
              <BookOpen className="h-8 w-8 text-muted" />
            </span>
            <p className="mt-5 text-lg font-semibold">No books yet</p>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Books you buy will appear here instantly, ready to read in our secure reader.
            </p>
            <Button href="/class/class-10" className="mt-6" icon={BookOpen}>
              Browse books
            </Button>
            <div className="mt-6">
              <Badge>
                <Lock className="h-4 w-4 text-brand" /> Secure payments · instant access
              </Badge>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
