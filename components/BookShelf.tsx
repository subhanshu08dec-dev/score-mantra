"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BookOpen } from "./icons";

export type ShelfBook = { slug: string; title: string; subject: string; cover?: string; klass: string; kind: string };

const label = (b: ShelfBook) =>
  [b.klass === "class-12" ? "Class 12" : b.klass === "class-10" ? "Class 10" : "", b.kind === "notes" ? "Notes" : b.kind ? "Sample Papers" : ""]
    .filter(Boolean)
    .join(" · ");

/** One long wooden shelf. Swipe sideways, start to end (no looping); books tilt along a gentle arc. */
export function BookShelf({ books }: { books: ShelfBook[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      for (const col of Array.from(el.querySelectorAll<HTMLElement>("[data-col]"))) {
        const d = Math.max(-2, Math.min(2, (col.offsetLeft + col.offsetWidth / 2 - mid) / col.offsetWidth));
        const book = col.querySelector<HTMLElement>("[data-tilt]");
        if (!book) continue;
        // slight arc: books away from the middle sit a little lower and lean outwards
        book.style.transform = `translateY(${d * d * 9}px) rotateZ(${d * 3.5}deg) rotateY(${-d * 14 - 6}deg)`;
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
  }, [books.length]);

  return (
    <div className="bookcase">
      <div ref={track} className="shelf-track">
        <div className="shelf-inner">
          <div className="shelf-line">
            {books.map((p) => (
              <div key={p.slug} data-col className="shelf-col">
                <Link href={`/reader/${p.slug}`} className="shelf-book group" title={`Open ${p.title}`}>
                  <span data-tilt className="shelf-book-inner">
                    {p.cover ? (
                      <Image src={p.cover} alt={p.title} width={240} height={340} className="h-auto w-full" />
                    ) : (
                      <span className="flex aspect-[240/340] items-center justify-center bg-surface p-2 text-center text-xs font-bold">{p.subject}</span>
                    )}
                    <span className="shelf-book-spine" />
                    <span className="shelf-book-open">
                      <BookOpen className="h-3.5 w-3.5" /> Open
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <div className="shelf-plank" />
          <div className="shelf-labels">
            {books.map((p) => (
              <div key={p.slug} className="shelf-col shelf-cap">
                <span className="block break-words text-[11px] font-bold leading-tight text-[#f3e3c7] sm:text-xs">{p.subject || p.title}</span>
                <span className="mt-0.5 block text-[10px] leading-tight text-[#f3e3c7]/70 sm:text-[11px]">{label(p)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {books.length > 3 && <p className="pb-1 pt-3 text-center text-[11px] font-semibold tracking-wide text-[#f3e3c7]/70">← Swipe along the shelf →</p>}
    </div>
  );
}
