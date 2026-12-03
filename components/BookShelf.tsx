"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BookOpen } from "./icons";

export type ShelfBook = { slug: string; title: string; subject: string; cover?: string; klass: string; kind: string };

const label = (b: ShelfBook) => (b.klass === "class-12" ? "Class 12" : b.klass === "class-10" ? "Class 10" : "");

/** One shelf: swipe sideways from first to last book (no looping). Books always stand on the plank. */
function ShelfRow({ books }: { books: ShelfBook[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      for (const col of Array.from(el.querySelectorAll<HTMLElement>("[data-col]"))) {
        const d = Math.max(-1.6, Math.min(1.6, (col.offsetLeft + col.offsetWidth / 2 - mid) / col.offsetWidth));
        const book = col.querySelector<HTMLElement>("[data-tilt]");
        if (!book) continue;
        // pivots on the bottom edge, so a book can lean but never leaves the plank
        book.style.transform = `rotateY(${-d * 22 - 4}deg) rotateZ(${d * 2.2}deg)`;
        book.style.filter = `brightness(${1 - Math.min(Math.abs(d), 1.6) * 0.1})`;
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
    <div className="shelf-unit">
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
                    <span className="shelf-book-gloss" />
                  </span>
                  <span className="shelf-shadow" />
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
      {books.length > 2 && <p className="shelf-hint">← swipe →</p>}
    </div>
  );
}

/** Wooden bookcase with one shelf per category: Notes on top, Sample Papers below. */
export function BookShelf({ books }: { books: ShelfBook[] }) {
  const notes = books.filter((b) => b.kind === "notes");
  const papers = books.filter((b) => b.kind !== "notes");
  const groups = [
    { name: "Notes", icon: "📘", list: notes },
    { name: "Sample Papers", icon: "📝", list: papers },
  ].filter((g) => g.list.length > 0);

  return (
    <div className="bookcase">
      <div className="bookcase-top" />
      {groups.map((g) => (
        <section key={g.name} className="shelf-section">
          <div className="shelf-plate">
            <span aria-hidden="true">{g.icon}</span> {g.name}
            <span className="shelf-count">{g.list.length}</span>
          </div>
          <ShelfRow books={g.list} />
        </section>
      ))}
    </div>
  );
}
