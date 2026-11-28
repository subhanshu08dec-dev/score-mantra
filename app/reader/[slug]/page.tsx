import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Lock } from "@/components/icons";
import { ReaderViewer } from "@/components/ReaderViewer";
import { Button } from "@/components/ui";
import { getCurrentUser, isAdmin } from "@/lib/auth";
import { findBook } from "@/lib/catalog";
import { getCatalog } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Reader", robots: { index: false, follow: false } };

type Props = { params: Promise<{ slug: string }> };

export default async function ReaderPage({ params }: Props) {
  const { slug } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/reader/${encodeURIComponent(slug)}`);

  const supabase = await createClient();
  const { data: owned } = await supabase
    .from("purchases")
    .select("book_slug")
    .eq("user_id", user.id)
    .eq("book_slug", slug)
    .maybeSingle();
  const allowed = Boolean(owned) || (await isAdmin());
  const book = findBook(await getCatalog(), slug);
  const title = book?.title ?? "Your book";

  if (!allowed) {
    return (
      <section className="flex min-h-[60vh] items-center py-20">
        <div className="mx-auto flex max-w-md flex-col items-center px-5 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-white/[0.03]">
            <Lock className="h-8 w-8 text-brand" />
          </span>
          <h1 className="mt-6 text-2xl font-bold">You haven&apos;t bought this book yet</h1>
          <p className="mt-2 text-muted">Buy it once and read it anytime from My Purchases.</p>
          <Button href={`/books/${slug}`} className="mt-8" iconRight={ArrowRight}>
            View book
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6 sm:py-10">
      <div className="mx-auto max-w-5xl px-3 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
          <div>
            <Link href="/my-purchases" className="text-xs text-faint hover:text-text">
              ← My Purchases
            </Link>
            <h1 className="mt-1 text-xl font-bold sm:text-2xl">{title}</h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-muted">
            <Lock className="h-3.5 w-3.5 text-brand" /> Protected copy · {user.email}
          </span>
        </div>
        <ReaderViewer slug={slug} watermark={`${user.name} · ${user.email}`} />
      </div>
    </section>
  );
}
