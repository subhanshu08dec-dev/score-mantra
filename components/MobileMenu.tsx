"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Close, Menu } from "./icons";

/** ☰ dropdown. Tapping anywhere outside it (a full-screen invisible layer), scrolling, Esc or choosing a link closes it. */
export function MobileMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onScroll = () => Math.abs(window.scrollY - startY) > 8 && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // a tap anywhere outside the button + dropdown closes it (header bar, page, anything)
    const onOutside = (e: Event) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside, true);
    document.addEventListener("touchstart", onOutside, { capture: true, passive: true });
    return () => {
      document.removeEventListener("pointerdown", onOutside, true);
      document.removeEventListener("touchstart", onOutside, true);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative z-50 lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-line bg-white/[0.03] transition hover:bg-white/[0.08] sm:h-10 sm:w-10"
      >
        {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open &&
        createPortal(
          <div
            aria-hidden="true"
            className="fixed inset-0 z-30 cursor-pointer"
            onPointerDown={() => setOpen(false)}
          />,
          document.body,
        )}

      {open && (
        <nav
          onClick={(e) => (e.target as HTMLElement).closest("a, button") && setOpen(false)}
          className="absolute right-0 top-12 z-50 w-60 overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/60"
        >
          {children}
        </nav>
      )}
    </div>
  );
}
