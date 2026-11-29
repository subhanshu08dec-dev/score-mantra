import { bundleFullPrice, findBook, type Bundle, type Catalog } from "@/lib/catalog";
import { AddToCartButton } from "./cart";

/** One persuasive "best value" combo card, shown just above Sample Papers. */
export function SmartCombo({ bundle, catalog }: { bundle: Bundle; catalog: Catalog }) {
  const full = bundleFullPrice(catalog, bundle);
  const save = Math.max(0, full - bundle.price);
  const pct = full > 0 ? Math.round((save / full) * 100) : 0;
  const n = bundle.books.length;
  const perBook = Math.round(bundle.price / n);
  const titles = bundle.books.map((s) => findBook(catalog, s)?.title).filter(Boolean) as string[];

  return (
    <div className="reveal relative overflow-hidden rounded-3xl border-2 border-brand/60 bg-gradient-to-br from-brand/[0.16] via-brand/[0.06] to-transparent p-5 shadow-[0_0_40px_-12px_rgba(250,193,14,0.55)] sm:p-7">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/20 blur-3xl" />
      <div className="relative flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-brand px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink">
          ⭐ Smart choice
        </span>
        {pct > 0 && (
          <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs font-bold text-green-300">
            {pct}% OFF
          </span>
        )}
        <span className="text-xs font-semibold text-muted">Most students pick this</span>
      </div>

      <h3 className="relative mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
        Why buy one by one? Get <span className="text-brand">all {n} books</span> for just{" "}
        <span className="text-brand">₹{bundle.price}</span>
      </h3>
      <p className="relative mt-2 text-sm text-muted sm:text-base">
        Notes to <b className="text-text">learn</b> + Sample Papers to <b className="text-text">practise</b> — the
        complete board-exam kit. That&apos;s only <b className="text-brand">₹{perBook} per book</b>.
      </p>

      {titles.length > 0 && (
        <ul className="relative mt-4 grid gap-1.5 text-sm sm:grid-cols-2">
          {titles.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="text-green-300">✓</span> {t}
            </li>
          ))}
        </ul>
      )}

      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          {full > bundle.price && <p className="text-sm text-faint line-through">Separately ₹{full}</p>}
          <p className="text-3xl font-extrabold text-brand">₹{bundle.price}</p>
          {save > 0 && <p className="text-sm font-bold text-green-300">You save ₹{save} 🎉</p>}
        </div>
        <AddToCartButton
          slug={bundle.slug}
          label={`Get all ${n} — ₹${bundle.price}`}
          goToCart
          className="h-12 px-6 text-base"
        />
      </div>
      <p className="relative mt-3 text-xs text-faint">🔒 Instant access in My Purchases · Read on any device</p>
    </div>
  );
}
