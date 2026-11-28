import Image from "next/image";
import Link from "next/link";
import type { Book } from "@/lib/catalog";
import { AddToCartButton } from "./cart";
import { Eye, Star } from "./icons";
import { BookCover, Pill } from "./ui";

export function BookCard({ book }: { book: Book }) {
  const off = Math.round(((book.mrp - book.price) / book.mrp) * 100);
  const klassName = book.klass === "class-10" ? "Class 10" : "Class 12";

  return (
    <article className="reveal group flex h-full flex-col rounded-card border border-line bg-white/[0.02] p-3 transition duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-4">
      <Link href={`/books/${book.slug}`} className="relative block overflow-hidden rounded-xl bg-surface">
        {book.cover ? (
          <div className="relative aspect-[3/4]">
            <Image
              src={book.cover}
              alt={`${book.title} cover`}
              fill
              sizes="(min-width: 1024px) 240px, 45vw"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <BookCover klass={klassName} subject={book.subject} tone={book.tone} className="rounded-xl" />
        )}
        {off > 0 && (
          <span className="absolute left-2 top-2 rounded-md bg-brand px-2 py-0.5 text-xs font-bold text-ink">
            {off}% OFF
          </span>
        )}
      </Link>

      <div className="mt-3 flex flex-1 flex-col px-1">
        <div className="flex min-h-[1.375rem] flex-wrap gap-1.5">
          <Pill tone={book.tone}>{book.subject}</Pill>
          {book.dummy && !book.comingSoon && <Pill tone="yellow">Sample</Pill>}
          {book.comingSoon && <Pill tone="yellow">Soon</Pill>}
        </div>
        <h3 className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-tight sm:min-h-[2.75rem] sm:text-base">
          <Link href={`/books/${book.slug}`} className="hover:text-brand">
            {book.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-faint">{klassName} · E-book (PDF)</p>
        {book.sampleRating && (
          <div className="mt-1.5 flex items-center gap-1.5" title="Sample rating for preview">
            <span className="flex gap-px" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((i) => {
                const fill = Math.max(0, Math.min(1, book.sampleRating! - (i - 1)));
                return (
                  <span key={i} className="relative h-3.5 w-3.5">
                    <Star className="absolute inset-0 h-3.5 w-3.5 text-white/20" />
                    <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                      <Star className="h-3.5 w-3.5 fill-brand text-brand" />
                    </span>
                  </span>
                );
              })}
            </span>
            <span className="text-xs font-semibold">{book.sampleRating.toFixed(1)}</span>
            <span className="sr-only">out of 5 (sample rating)</span>
          </div>
        )}

        <div className="mt-auto pt-3">
          <p className="flex items-baseline gap-2">
            <span className="text-lg font-bold">₹{book.price}</span>
            {book.mrp > book.price && <span className="text-sm text-faint line-through">₹{book.mrp}</span>}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href={`/books/${book.slug}#preview`}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-white/[0.03] text-xs font-semibold transition hover:border-white/25 sm:text-sm"
            >
              <Eye className="h-4 w-4" />
              Preview
            </Link>
            {book.comingSoon ? (
              <span className="inline-flex h-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-xs font-semibold text-faint sm:text-sm">
                Coming soon
              </span>
            ) : (
              <AddToCartButton slug={book.slug} label="Add" className="h-9 text-xs sm:text-sm" />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
