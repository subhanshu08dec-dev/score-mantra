import Link from "next/link";
import { BookCard } from "./BookCard";
import { SamplePaperCard } from "./SamplePaperCard";
import { SlashAccent } from "./ui";
import type { Book } from "@/lib/catalog";

export function CatalogSection({ id, title, sub, items }: { id?: string; title: string; sub?: string; items: Book[] }) {
  if (items.length === 0) return null;
  return (
    <section id={id} className="scroll-mt-32">
      <SlashAccent />
      <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        {sub && <p className="pb-1 text-sm font-medium uppercase tracking-[0.15em] text-muted">{sub}</p>}
      </div>
      <div
        className={`mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 ${items.length > 3 ? "lg:grid-cols-4" : ""}`}
      >
        {items.map((b) =>
          b.kind === "sample-paper" && b.comingSoon ? (
            <SamplePaperCard key={b.slug} paper={b} />
          ) : (
            <BookCard key={b.slug} book={b} />
          ),
        )}
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, accent, text, links }: {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  links?: { href: string; label: string; gold?: boolean }[];
}) {
  return (
    <section className="border-b border-line pb-10 pt-12 sm:pt-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">{eyebrow}</p>
        <h1 className="text-[clamp(2rem,8vw,3.25rem)] font-extrabold leading-tight tracking-tight">
          {title} <span className="text-shine" data-text={`${accent}`}>{accent}</span>
        </h1>
        <p className="max-w-xl text-lg text-muted">{text}</p>
        {links && (
          <nav className="mt-2 flex flex-wrap justify-center gap-2 sm:gap-3">
            {links.map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                className={
                  l.gold
                    ? "relative overflow-hidden rounded-full border border-brand/60 bg-brand/15 px-4 py-2 text-sm font-extrabold text-brand shadow-[0_0_22px_-6px_rgba(250,193,14,0.7)] transition hover:bg-brand/25 sm:px-5"
                    : "rounded-full border border-line bg-white/[0.04] px-4 py-2 text-sm font-semibold transition hover:border-brand/50 hover:text-brand sm:px-5"
                }
              >
                {l.gold && <span aria-hidden="true" className="ncert-ring pointer-events-none absolute inset-0" style={{ borderRadius: "inherit" }} />}
                {l.label}
                {l.gold ? " ✦" : ""}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
