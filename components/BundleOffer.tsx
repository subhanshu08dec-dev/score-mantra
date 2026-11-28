import Image from "next/image";
import { bundleFullPrice, findBook, type Book, type Bundle, type Catalog } from "@/lib/catalog";
import { AddToCartButton } from "./cart";
import { CheckCircle } from "./icons";
import { SlashAccent } from "./ui";

export function BundleOffer({ bundle, catalog }: { bundle: Bundle; catalog: Catalog }) {
  const full = bundleFullPrice(catalog, bundle);
  const items = bundle.books.map((s) => findBook(catalog, s)).filter((b): b is Book => Boolean(b));

  return (
    <section className="reveal relative mt-16 overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-[#2a2108] via-[#141006] to-[#0a0a0b] p-6 sm:p-10">
      <div aria-hidden="true" className="aurora -right-20 -top-20 h-72 w-72 bg-brand/20" />

      <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <SlashAccent />
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">Combo offer</p>
          <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Why pay more when you can get all three for <span className="text-shine" data-text={`₹${bundle.price}`}>₹{bundle.price}</span>?
          </h2>

          <ul className="mt-6 space-y-2.5">
            {items.map((b) => (
              <li key={b.slug} className="flex items-center gap-3 text-sm text-muted sm:text-base">
                <CheckCircle className="h-5 w-5 shrink-0 text-brand" />
                {b.title}
                <span className="ml-auto text-sm text-faint line-through">₹{b.price}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <p className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold sm:text-4xl">₹{bundle.price}</span>
              <span className="text-lg text-faint line-through">₹{full}</span>
              <span className="rounded-md bg-green-500/15 px-2 py-0.5 text-sm font-semibold text-green-300">
                Save ₹{full - bundle.price}
              </span>
            </p>
            <AddToCartButton slug={bundle.slug} label="Add Combo to Cart" className="h-12 w-full px-6 text-base sm:w-auto" />
          </div>
          <p className="mt-4 text-xs text-faint">
            Already added one or two of these? Add the rest and the combo price applies automatically.
          </p>
        </div>

        {/* stacked covers */}
        <div className="relative mx-auto h-48 w-56 sm:h-64 sm:w-72 md:order-none -order-1">
          {items.map((b, i) => (
            <div
              key={b.slug}
              className="float absolute top-0 w-28 overflow-hidden rounded-md shadow-[10px_16px_30px_-10px_rgb(0_0_0/0.9)] ring-1 ring-white/15 sm:w-36"
              style={{
                left: `${i * 26}%`,
                zIndex: i === 1 ? 3 : 2 - i,
                ["--tilt" as string]: `${(i - 1) * 9}deg`,
                animationDelay: `${-i * 1.7}s`,
                marginTop: i === 1 ? 0 : 18,
              }}
            >
              {b.cover && (
                <Image src={b.cover} alt={`${b.title} cover`} width={320} height={452} className="h-auto w-full" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
