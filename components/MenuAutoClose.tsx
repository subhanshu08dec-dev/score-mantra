"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Put inside a <details> menu: it closes on outside tap, page scroll, Esc, link tap and page change. */
export function MenuAutoClose() {
  const ref = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  // close after moving to another page
  useEffect(() => {
    ref.current?.closest("details")?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const menu = ref.current?.closest("details");
    if (!menu) return;
    const close = () => menu.removeAttribute("open");
    const outside = (e: Event) => {
      if (menu.open && !menu.contains(e.target as Node)) close();
    };
    const onClickInside = (e: Event) => {
      if ((e.target as HTMLElement).closest("a, button:not(summary)")) close();
    };
    let startY = 0;
    const onScroll = () => {
      if (menu.open && Math.abs(window.scrollY - startY) > 8) close();
    };
    const onToggle = () => {
      startY = window.scrollY;
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();

    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("touchstart", outside, { capture: true, passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    menu.addEventListener("click", onClickInside);
    menu.addEventListener("toggle", onToggle);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("touchstart", outside, true);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      menu.removeEventListener("click", onClickInside);
      menu.removeEventListener("toggle", onToggle);
    };
  }, []);

  return <span ref={ref} className="hidden" aria-hidden="true" />;
}
