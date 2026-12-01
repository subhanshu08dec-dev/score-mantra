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
    return { slug, title: b?.title ?? slug, subject: b?.subject ?? "", cover: b?.cover, klass: b?.klass ?? "", kind: b?.kind ?? "", date: r.created_at as string };
  });

  // Neat order: Class 10 first, then 12; notes before sample papers; then by subject.
  const sorted = [...purchases].sort(
    (x, y) => x.klass.localeCompare(y.klass) || x.kind.localeCompare(y.kind) || x.subject.localeCompare(y.subject),
  );
  const perShelf = 3;
  const shelves = Array.from({ length: Math.ceil(sorted.length / perShelf) }, (_, i) => sorted.slice(i * perShelf, i * perShelf + perShelf));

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
          <>
            <p className="mt-2 text-sm text-muted">Tap a book to open it.</p>
            <div className="bookcase mt-6">
              {shelves.map((row, i) => (
                <div key={i} className="shelf-row">
                  <div className="shelf-books">
                    {row.map((p) => (
                      <Link key={p.slug} href={`/reader/${p.slug}`} className="shelf-book group" title={`Open ${p.title}`}>
                        <span className="shelf-book-inner">
                          {p.cover ? (
                            <Image src={p.cover} alt={p.title} width={240} height={340} className="h-auto w-full" />
                          ) : (
                            <span className="flex aspect-[240/340] items-center justify-center bg-surface p-2 text-center text-xs font-bold">{p.subject}</span>
                          )}
                          <span className="shelf-book-spine" />
                          <span className="shelf-book-open">
                            <BookOpen className="h-4 w-4" /> Open
                          </span>
                        </span>
                        <span className="mt-2 line-clamp-2 text-center text-[11px] font-semibold leading-tight text-[#f3e3c7] sm:text-xs">
                          {p.subject || p.title}
                          <span className="block font-normal opacity-70">
                            {p.klass === "class-12" ? "Class 12" : p.klass === "class-10" ? "Class 10" : ""}
                            {p.kind ? ` · ${p.kind === "notes" ? "Notes" : "Sample Papers"}` : ""}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="shelf-plank" />
                </div>
              ))}
            </div>
          </>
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
