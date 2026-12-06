import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/cart";
import { BookOpen, CheckCircle, Eye, FileText, Lock, Star } from "@/components/icons";
import { Book3D, BookCover, Pill, SlashAccent } from "@/components/ui";
import { classes, findBook, isNcertDecoded, streams } from "@/lib/catalog";
import { getCatalog } from "@/lib/data";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const catalog = await getCatalog();
  return catalog.books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = findBook(await getCatalog(), slug);
  if (!book) return { title: "Book" };
  return { title: `${book.title} — ${classes[book.klass].name}`, description: book.description || undefined };
}

const paperPerks = [
  { icon: FileText, text: "15 sample papers" },
  { icon: CheckCircle, text: "100% latest CBSE board pattern" },
  { icon: BookOpen, text: "Practice like the real board exam, with solutions" },
  { icon: Lock, text: "Read anytime in My Purchases" },
];

const ncertPerks = [
  { icon: FileText, text: "NCERT turned into short notes" },
  { icon: CheckCircle, text: "10-year PYQs after every topic" },
  { icon: BookOpen, text: "PYQs topic-wise and chapter-wise" },
  { icon: Eye, text: "PYQ heat-map analysis" },
  { icon: Star, text: "Chapter-wise weightage" },
  { icon: Lock, text: "Read anytime in My Purchases" },
];

const perks = [
  { icon: CheckCircle, text: "100% NCERT based" },
  { icon: BookOpen, text: "Concepts + exam-oriented notes" },
  { icon: FileText, text: "Chapter-wise cheat sheets" },
  { icon: Lock, text: "Read anytime in My Purchases" },
];

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const catalog = await getCatalog();
  const book = findBook(catalog, slug);
  if (!book) notFound();

  const klassName = classes[book.klass].name;
  const off = book.mrp > book.price ? Math.round(((book.mrp - book.price) / book.mrp) * 100) : 0;
  const combo = catalog.bundles.find((b) => b.books.includes(book.slug));
  const kindLabel = book.kind === "sample-paper" ? "Sample Papers" : "Notes";

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line py-10 sm:py-16">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="aurora left-[5%] top-10 h-72 w-72 bg-brand/15" />
          <div className="aurora right-[5%] top-24 h-72 w-72 bg-blue-600/20" style={{ animationDelay: "-9s" }} />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          {/* Cover */}
          <div className="flex justify-center">
            {book.cover ? (
              <Book3D
                src={book.cover}
                alt={`${book.title} cover`}
                angle={-22}
                priority
                className="[--t:24px] [--w:200px] sm:[--t:30px] sm:[--w:250px]"
              />
            ) : (
              <div className="float w-48 sm:w-60">
                <BookCover klass={klassName} subject={book.subject} tone={book.tone} />
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <nav className="text-xs text-faint">
              <Link href={`/class/${book.klass}`} className="hover:text-text">
                {klassName}
              </Link>{" "}
              / {kindLabel}
            </nav>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Pill tone={book.tone}>{book.subject}</Pill>
              {book.streams?.map((s) => (
                <Pill key={s} tone={streams[s].tone}>
                  {streams[s].name}
                </Pill>
              ))}
              {(book.dummy || book.comingSoon) && <Pill tone="yellow">{book.comingSoon ? "Coming soon" : "Sample"}</Pill>}
            </div>
            <h1 className="mt-3 text-[clamp(1.9rem,6vw,3rem)] font-extrabold leading-tight tracking-tight">
              {book.title}
            </h1>
            <p className="mt-1 text-sm text-muted">
              {klassName} · {kindLabel} · E-book read on Score Mantra
            </p>

            {book.sampleRating && (
              <p className="mt-3 flex items-center gap-1.5 text-sm">
                <Star className="h-4 w-4 fill-brand text-brand" />
                <span className="font-semibold">{book.sampleRating.toFixed(1)}</span>
                <span className="text-faint">sample rating</span>
              </p>
            )}

            {book.description && <p className="mt-5 max-w-xl leading-relaxed text-muted">{book.description}</p>}

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {(isNcertDecoded(book) ? ncertPerks : book.kind === "sample-paper" ? paperPerks : perks).map(({ icon: IconC, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-sm text-muted">
                  <IconC className="h-5 w-5 shrink-0 text-brand" />
                  {text}
                </li>
              ))}
            </ul>

            {book.comingSoon ? (
              <p className="mt-8 inline-flex rounded-xl border border-brand/30 bg-brand/10 px-5 py-3 font-semibold text-brand">
                Coming soon. Stay tuned!
              </p>
            ) : (
              <>
                <p className="mt-8 flex items-baseline gap-3">
                  <span className="text-4xl font-extrabold">₹{book.price}</span>
                  {off > 0 && (
                    <>
                      <span className="text-lg text-faint line-through">₹{book.mrp}</span>
                      <span className="rounded-md bg-green-500/15 px-2 py-0.5 text-sm font-semibold text-green-300">
                        {off}% off
                      </span>
                    </>
                  )}
                </p>
                <div className="mt-5 grid max-w-md grid-cols-2 gap-3">
                  <AddToCartButton slug={book.slug} className="h-12 text-base" />
                  <AddToCartButton slug={book.slug} label="Buy Now" goToCart variant="cta" className="h-12 text-base" />
                </div>
                {combo && (
                  <p className="mt-4 text-sm text-muted">
                    💡 Part of the <span className="font-semibold text-brand">₹{combo.price} combo</span>.{" "}
                    <Link href={`/class/${book.klass}`} className="underline underline-offset-2 hover:text-text">
                      See combo
                    </Link>
                  </p>
                )}
                <p className="mt-3 text-xs text-faint">
                  Not sure yet?{" "}
                  <Link href="/#free-demo" className="text-brand underline">
                    Try our free demo notes
                  </Link>
                  .
                </p>
                <p className="mt-1 text-xs text-faint">
                  Already bought it? Open it from ☰ → <Link href="/my-purchases" className="underline">My Purchases</Link>.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8 sm:py-20">
        {/* Chapters */}
        {book.chapters && book.chapters.length > 0 && (
          <section>
            <SlashAccent />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What&apos;s inside</h2>
            <ol className="mt-6 grid gap-2 sm:grid-cols-2">
              {book.chapters.map((ch, i) => (
                <li key={`${i}-${ch}`} className="flex gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-sm">
                  <span className="font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
                  {ch}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </>
  );
}
