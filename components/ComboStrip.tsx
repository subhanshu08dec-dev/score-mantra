import { bundleFullPrice, type Bundle, type Catalog } from "@/lib/catalog";
import { AddToCartButton } from "./cart";

/** Compact one-line combo offer. */
export function ComboStrip({ bundle, catalog }: { bundle: Bundle; catalog: Catalog }) {
  const full = bundleFullPrice(catalog, bundle);
  return (
    <div className="reveal flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand/40 bg-brand/[0.08] px-4 py-3 sm:px-5">
      <p className="text-sm font-semibold sm:text-base">
        🔥 Get all {bundle.books.length} for <span className="font-extrabold text-brand">₹{bundle.price}</span>
        {full > bundle.price && (
          <>
            <span className="ml-1.5 text-faint line-through">₹{full}</span>
            <span className="ml-1.5 text-xs font-bold text-green-300">Save ₹{full - bundle.price}</span>
          </>
        )}
      </p>
      <AddToCartButton slug={bundle.slug} label={`Add all ${bundle.books.length}`} className="h-10 px-4 text-sm" />
    </div>
  );
}
