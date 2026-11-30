"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Item = { slug: string; title: string; subject: string; cover?: string };

/** Swipeable row of 3D book covers that bend along a gentle arc as you scroll. */
export function CurveCarousel({ items }: { items: Item[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      for (const card of Array.from(el.children) as HTMLElement[]) {
        const center = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.max(-1.6, Math.min(1.6, (center - mid) / card.offsetWidth)); // −1.6 … 1.6
        const book = card.firstElementChild as HTMLElement | null;
        if (!book) continue;
        // arc: cards drop and turn away from the middle; the centre card sits tallest
        book.style.transform = `translateY(${d * d * 14}px) rotateY(${-d * 22 - 8}deg) rotateZ(${d * 4}deg) scale(${1 - Math.min(Math.abs(d), 1.4) * 0.1})`;
        book.style.opacity = String(1 - Math.min(Math.abs(d), 1.6) * 0.2);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={track}
      className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[calc(50%-4.5rem)] pb-6 pt-4 [perspective:900px] [scrollbar-width:none] sm:-mx-10 md:mx-0 [&::-webkit-scrollbar]:hidden"
    >
      {items.map((b) => (
        <figure key={b.slug} className="w-36 shrink-0 snap-center sm:w-40">
          <div className="relative transition-transform duration-150 ease-out [transform-style:preserve-3d] will-change-transform">
            <div className="relative overflow-hidden rounded-r-md rounded-l-sm shadow-[14px_18px_28px_-12px_rgb(0_0_0/0.9)] ring-1 ring-white/15">
              {b.cover ? (
                <Image src={b.cover} alt={`${b.title} cover`} width={320} height={452} className="h-auto w-full" />
              ) : (
                <div className="flex aspect-[320/452] items-center justify-center bg-white/5 p-3 text-center text-sm font-bold">
                  {b.subject}
                </div>
              )}
              {/* spine shading + gloss for a 3D book feel */}
              <span className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/45 via-white/10 to-transparent" />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/25" />
            </div>
            {/* page edges */}
            <span className="pointer-events-none absolute right-[-5px] top-[3px] bottom-[3px] w-[5px] rounded-r-sm bg-[repeating-linear-gradient(to_bottom,#f2efe6_0_1px,#d9d4c5_1px_2px)] [transform:rotateY(90deg)] [transform-origin:left]" />
          </div>
          <figcaption className="mt-3 line-clamp-2 text-center text-xs font-semibold text-muted">{b.subject}</figcaption>
        </figure>
      ))}
    </div>
  );
}
