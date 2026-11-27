"use client";

import Image from "next/image";
import Link from "next/link";
import { AddToCartButton, useCart } from "@/components/cart";
import { ArrowRight, BookOpen, Cart as CartIcon, Lock, Trash } from "@/components/icons";
import { BookCover, Button, Pill } from "@/components/ui";
import { getBook, getBundle, priceCart } from "@/lib/catalog";

export default function CartPage() {
  const { items, remove, ready } = useCart();
  const summary = priceCart(items);

  if (!ready) return <div className="min-h-[50vh]" />;

  if (items.length === 0) {
    return (
      <section className="flex min-h-[60vh] items-center py-20">
        <div className="mx-auto flex max-w-md flex-col items-center px-5 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-white/[0.03]">
            <CartIcon className="h-8 w-8 text-muted" />
          </span>
          <h1 className="mt-6 text-3xl font-bold">Your cart is empty</h1>
          <p className="mt-3 text-muted">Pick your books and come back here to buy them together.</p>
          <Button href="/class/class-10" className="mt-8" icon={BookOpen}>
            Browse Class 10 books
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Your <span className="text-brand">Cart</span>
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          {/* Items */}
          <ul className="space-y-3">
            {items.map((slug) => {
              const bundle = getBundle(slug);
              const book = getBook(slug);
              const title = bundle?.title ?? book?.title ?? slug;
              const price = bundle ? bundle.price : book?.price;
              const firstCover = bundle ? getBook(bundle.books[0])?.cover : book?.cover;
              return (
                <li key={slug} className="flex gap-4 rounded-card border border-line bg-white/[0.02] p-3 sm:p-4">
                  <div className="relative w-16 shrink-0 overflow-hidden rounded-md sm:w-20">
                    {firstCover ? (
                      <Image src={firstCover} alt="" width={160} height={226} className="h-auto w-full" />
                    ) : (
                      book && <BookCover klass="E-book" subject={book.subject} tone={book.tone} />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex flex-wrap gap-1.5">
                      {bundle ? <Pill tone="yellow">Combo · 3 books</Pill> : book && <Pill tone={book.tone}>{book.subject}</Pill>}
                    </div>
                    <p className="mt-1.5 font-semibold leading-snug">{title}</p>
                    <p className="mt-0.5 text-xs text-faint">E-book (PDF) · instant access after payment</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <span className="text-lg font-bold">₹{price}</span>
                      <button
                        type="button"
                        onClick={() => remove(slug)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-sm text-muted transition hover:bg-white/[0.05] hover:text-red-300"
                      >
                        <Trash className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}

            {/* Combo nudge */}
            {summary.suggestion && (
              <li className="rounded-card border border-brand/30 bg-brand/[0.06] p-4 sm:p-5">
                <p className="font-semibold">
                  Add {summary.suggestion.missing.map((s) => getBook(s)?.subject).join(" & ")} and pay just{" "}
                  <span className="text-brand">₹{summary.suggestion.bundle.price}</span> for all three!
                </p>
                <p className="mt-1 text-sm text-muted">Why pay more when the combo costs less?</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {summary.suggestion.missing.map((s) => (
                    <AddToCartButton
                      key={s}
                      slug={s}
                      label={`Add ${getBook(s)?.subject}`}
                      className="h-10 px-4 text-sm"
                    />
                  ))}
                </div>
              </li>
            )}
          </ul>

          {/* Summary */}
          <aside className="h-fit rounded-card border border-line bg-surface p-5 sm:p-6 lg:sticky lg:top-32">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">{summary.books.length} book{summary.books.length === 1 ? "" : "s"}</dt>
                <dd>₹{summary.subtotal}</dd>
              </div>
              {summary.savings > 0 && (
                <div className="flex justify-between text-green-300">
                  <dt>Combo discount</dt>
                  <dd>−₹{summary.savings}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-line pt-3 text-lg font-bold">
                <dt>Total</dt>
                <dd>₹{summary.total}</dd>
              </div>
            </dl>

            <button
              type="button"
              disabled
              className="mt-6 inline-flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-cta/60 font-semibold text-white/80"
            >
              <Lock className="h-4 w-4" />
              Checkout opens soon
            </button>
            <p className="mt-3 text-center text-xs text-faint">
              Secure payment via UPI, cards &amp; net banking is being set up.
            </p>
            <Link
              href="/class/class-10"
              className="mt-5 flex items-center justify-center gap-1.5 text-sm font-medium text-muted transition hover:text-text"
            >
              Continue shopping <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
