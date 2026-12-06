"use client";

import Image from "next/image";
import Link from "next/link";
import { AddToCartButton, useCart } from "@/components/cart";
import { ArrowRight, BookOpen, Cart as CartIcon, Trash } from "@/components/icons";
import { BookCover, Button, Pill } from "@/components/ui";
import { CheckoutButton } from "@/components/CheckoutButton";
import { couponBundles, findBook, findBundle, priceCart } from "@/lib/catalog";
import { APPLIED, CartCoupon } from "@/components/CartCoupon";
import { TeamCode, TeamGetButton } from "@/components/TeamCode";
import { CART_COUPON, couponDiscount, couponOff } from "@/lib/coupon";
import { useEffect, useState } from "react";

export default function CartPage() {
  const { items, remove, ready, catalog } = useCart();
  const summary = priceCart(catalog, items);
  const getBook = (s: string) => findBook(catalog, s);
  const getBundle = (s: string) => findBundle(catalog, s);
  const [applied, setApplied] = useState(false);
  useEffect(() => {
    try {
      setApplied(sessionStorage.getItem(APPLIED) === "1");
    } catch {}
  }, []);
  const apply = () => {
    setApplied(true);
    try {
      sessionStorage.setItem(APPLIED, "1");
    } catch {}
  };
  const couponCombos = couponBundles(catalog, summary.appliedBundles);
  const hasCombo = couponCombos.length > 0;
  const expire = () => {
    setApplied(false);
    try {
      sessionStorage.removeItem(APPLIED);
    } catch {}
  };
  const comboBooks = Math.max(0, ...couponCombos.map((b) => b.books.length));
  const discount = applied ? couponDiscount(summary.total, CART_COUPON.code, comboBooks) : 0;
  const [teamCode, setTeamCode] = useState<string | null>(null);
  const payable = teamCode ? 0 : summary.total - discount;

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

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Items */}
          <ul className="min-w-0 space-y-3">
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
                      {bundle ? <Pill tone="yellow">Combo · {bundle.books.length} books</Pill> : book && <Pill tone={book.tone}>{book.subject}</Pill>}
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
                  <span className="text-brand">₹{summary.suggestion.bundle.price}</span> for all {summary.suggestion.bundle.books.length}!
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
          <aside className="h-fit min-w-0 max-w-full overflow-hidden rounded-card border border-line bg-surface p-5 sm:p-6 lg:sticky lg:top-32">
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
              {teamCode && (
                <div className="flex justify-between text-green-300">
                  <dt>Team code</dt>
                  <dd>−₹{summary.total}</dd>
                </div>
              )}
              {!teamCode && discount > 0 && (
                <div className="flex justify-between text-green-300">
                  <dt>Coupon {CART_COUPON.code}</dt>
                  <dd>−₹{discount}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-line pt-3 text-lg font-bold">
                <dt>Total</dt>
                <dd>₹{payable}</dd>
              </div>
            </dl>

            <div className="mt-5">
              {hasCombo && !teamCode && <CartCoupon applied={applied} onApply={apply} onExpire={expire} off={couponOff(comboBooks)} />}
            </div>

            <TeamCode code={teamCode} onApply={setTeamCode} onClear={() => setTeamCode(null)} />

            {teamCode ? (
              <TeamGetButton code={teamCode} />
            ) : (
              <>
                <CheckoutButton coupon={applied && hasCombo ? CART_COUPON.code : undefined} />
                <p className="mt-3 text-center text-xs text-faint">
                  Secure payment via UPI, cards &amp; net banking (Razorpay). Login required.
                </p>
              </>
            )}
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
