import Image from "next/image";
import Link from "next/link";
import type { Book } from "@/lib/catalog";
import { Eye } from "./icons";
import { BookCover, Pill } from "./ui";

export function BookCard({ book }: { book: Book }) {
  const off = Math.round(((book.mrp - book.price) / book.mrp) * 100);
  const klassName = book.klass === "class-10" ? "Class 10" : "Class 12";

  return (
    <article className="reveal group flex flex-col rounded-card border border-line bg-white/[0.02] p-3 transition duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-4">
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
        <div className="flex flex-wrap gap-1.5">
          <Pill tone={book.tone}>{book.subject}</Pill>
          {book.dummy && <Pill tone="yellow">Sample</Pill>}
        </div>
        <h3 className="mt-2 text-sm font-semibold leading-snug sm:text-base">
          <Link href={`/books/${book.slug}`} className="hover:text-brand">
            {book.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-faint">{klassName} · E-book (PDF)</p>

        <div className="mt-auto pt-3">
          <p className="flex items-baseline gap-2">
            <span className="text-lg font-bold">₹{book.price}</span>
            <span className="text-sm text-faint line-through">₹{book.mrp}</span>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href={`/books/${book.slug}#preview`}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-white/[0.03] text-xs font-semibold transition hover:border-white/25 sm:text-sm"
            >
              <Eye className="h-4 w-4" />
              Preview
            </Link>
            <Link
              href={`/books/${book.slug}`}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-brand text-xs font-bold text-ink transition hover:bg-brand-strong sm:text-sm"
            >
              Buy Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
