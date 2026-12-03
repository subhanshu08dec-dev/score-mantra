import { bundleFullPrice, findBook, type Bundle, type Catalog } from "@/lib/catalog";
import Link from "next/link";
import { AddToCartButton } from "./cart";
import { specialPrice } from "@/lib/coupon";

/** Compact, persuasive combo card. Wording follows what the combo contains. */
export function SmartCombo({ bundle, catalog, label }: { bundle: Bundle; catalog: Catalog; label?: string }) {
  const full = bundleFullPrice(catalog, bundle);
  const save = Math.max(0, full - bundle.price);
  const n = bundle.books.length;
  const finalPrice = n >= 6 ? specialPrice(bundle.price, n) : bundle.price;
  const pct = full > 0 ? Math.round(((full - finalPrice) / full) * 100) : 0;
  const kinds = new Set(bundle.books.map((s) => findBook(catalog, s)?.kind));
  const what =
    kinds.size === 1 && kinds.has("sample-paper") ? "sample papers" : kinds.size === 1 ? "notes" : "books";

  return (
    <div className="reveal flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand/60 bg-brand/[0.1] px-4 py-3 shadow-[0_0_24px_-10px_rgba(250,193,14,0.6)] sm:px-5">
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-brand px-2 py-0.5 uppercase tracking-wider text-ink">⭐ Smart choice</span>
          {pct > 0 && <span className="text-green-300">{pct}% OFF</span>}
          <Link
            href={`/bundles#${bundle.slug}`}
            className="font-bold text-red-500 underline decoration-red-500/50 underline-offset-2 transition hover:text-red-400 hover:decoration-red-400"
          >
            See what&apos;s inside →
          </Link>
        </p>
        <p className="mt-1 text-sm font-semibold sm:text-base">
          {label ? <b>{label}: </b> : "Why buy one by one? "}Get all {n} {what}
          {n >= 6 ? (
            <>
              {" "}for just <span className="text-lg font-extrabold text-brand sm:text-xl">₹{specialPrice(bundle.price, n)}</span>
              {full > 0 && <span className="ml-1.5 text-faint line-through">₹{full}</span>}
            </>
          ) : (
            <>
              {" "}for <span className="font-extrabold text-brand">₹{bundle.price}</span>
              {full > bundle.price && <span className="ml-1.5 text-faint line-through">₹{full}</span>}
              {save > 0 && <span className="ml-1.5 text-xs font-bold text-green-300">Save ₹{save}</span>}
            </>
          )}
        </p>
        {n >= 6 && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-brand/60 bg-brand/10 px-2.5 py-1 text-xs font-bold">
            🎟️ Special coupon unlocked: extra ₹{bundle.price - specialPrice(bundle.price, n)} OFF at checkout
            <span className="font-normal text-muted">(was ₹{bundle.price})</span>
          </p>
        )}
      </div>
      <AddToCartButton slug={bundle.slug} label={`Get all ${n}`} goToCart className="h-10 px-4 text-sm" />
    </div>
  );
}
