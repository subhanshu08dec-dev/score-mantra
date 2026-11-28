"use client";

// Shopping cart kept in the visitor's browser.
// At checkout the server re-prices everything — prices here are for display only.
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { findBook, findBundle, priceCart, type Catalog } from "@/lib/catalog";
import { Cart as CartIcon, Check } from "./icons";

const KEY = "sm-cart-v1";

type CartCtx = {
  catalog: Catalog;
  items: string[]; // book or combo slugs
  add: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
  has: (slug: string) => boolean;
  ready: boolean;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ catalog, children }: { catalog: Catalog; children: ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      const valid = Array.isArray(parsed)
        ? parsed.filter(
            (s): s is string => typeof s === "string" && Boolean(findBook(catalog, s) || findBundle(catalog, s)),
          )
        : [];
      setItems(valid);
    } catch {
      setItems([]);
    }
    setReady(true);
  }, [catalog]);

  const save = useCallback((next: string[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable — cart still works for this visit */
    }
  }, []);

  const value = useMemo<CartCtx>(() => {
    const add = (slug: string) => {
      const bundle = findBundle(catalog, slug);
      let next = items.filter((s) => s !== slug);
      if (bundle) next = next.filter((s) => !bundle.books.includes(s));
      if (!bundle && next.some((s) => findBundle(catalog, s)?.books.includes(slug))) return;
      save([...next, slug]);
    };
    return {
      catalog,
      items,
      ready,
      add,
      remove: (slug) => save(items.filter((s) => s !== slug)),
      clear: () => save([]),
      has: (slug) => items.includes(slug) || items.some((s) => findBundle(catalog, s)?.books.includes(slug)),
    };
  }, [catalog, items, ready, save]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

/** Header cart icon with item count */
export function CartLink() {
  const { items, catalog } = useCart();
  const count = priceCart(catalog, items).books.length;
  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
      className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-white/[0.03] transition hover:bg-white/[0.08] sm:h-10 sm:w-10"
    >
      <CartIcon className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-ink">
          {count}
        </span>
      )}
    </Link>
  );
}

export function AddToCartButton({
  slug,
  label = "Add to Cart",
  className = "",
  goToCart = false,
  variant = "brand",
}: {
  slug: string;
  label?: string;
  className?: string;
  goToCart?: boolean;
  variant?: "brand" | "cta";
}) {
  const { add, has, ready } = useCart();
  const inCart = ready && has(slug);

  if (inCart) {
    return (
      <Link
        href="/cart"
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-green-500/40 bg-green-500/10 font-semibold text-green-200 transition hover:bg-green-500/20 ${className}`}
      >
        <Check className="h-4 w-4" />
        In cart
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={() => {
        add(slug);
        if (goToCart) window.location.assign("/cart");
      }}
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg font-bold transition active:scale-[0.97] ${
        variant === "cta" ? "bg-cta text-white hover:bg-cta-strong" : "bg-brand text-ink hover:bg-brand-strong"
      } ${className}`}
    >
      <CartIcon className="h-4 w-4" />
      {label}
    </button>
  );
}
