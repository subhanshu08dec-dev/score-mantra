import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCard } from "@/components/BookCard";
import { BundleOffer } from "@/components/BundleOffer";
import { SamplePaperCard } from "@/components/SamplePaperCard";
import { Badge, IconTile, SlashAccent } from "@/components/ui";
import { booksFor, bundles, classes, samplePapers, streams, type Stream } from "@/lib/catalog";

type Klass = keyof typeof classes;
type Props = { params: Promise<{ klass: string }> };

export function generateStaticParams() {
  return Object.keys(classes).map((klass) => ({ klass }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { klass } = await params;
  const c = classes[klass as Klass];
  return { title: c ? `${c.name} E-Books` : "Class" };
}

function BookGrid({ items }: { items: ReturnType<typeof booksFor> }) {
  return (
    <div className={`mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 ${items.length > 3 ? "lg:grid-cols-4" : ""}`}>
      {items.map((b) => (
        <BookCard key={b.slug} book={b} />
      ))}
    </div>
  );
}

function SectionTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <>
      <SlashAccent />
      <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <p className="pb-1 text-sm font-medium uppercase tracking-[0.15em] text-muted">{sub}</p>
      </div>
    </>
  );
}

function PapersSection({ papers }: { papers: typeof samplePapers }) {
  return (
    <section id="sample-papers" className="scroll-mt-32">
      <SectionTitle title="Sample Papers" sub="Practice in the real exam pattern" />
      <div className={`mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 ${papers.length > 3 ? "lg:grid-cols-5" : ""}`}>
        {papers.map((p) => (
          <SamplePaperCard key={p.slug} paper={p} />
        ))}
      </div>
    </section>
  );
}

export default async function ClassPage({ params }: Props) {
  const { klass } = await params;
  const c = classes[klass as Klass];
  if (!c) notFound();

  const isTwelve = klass === "class-12";
  const order: Stream[] = ["pcb", "pcm"];
  const papers = samplePapers.filter((p) => p.klass === klass);
  const jumpLinks = isTwelve
    ? [{ id: "sample-papers", label: "Sample Papers" }, ...order.map((s) => ({ id: s, label: `${streams[s].name} Notes` }))]
    : [
        { id: "notes", label: "Notes" },
        { id: "sample-papers", label: "Sample Papers" },
      ];

  return (
    <>
      <section className="border-b border-line pb-10 pt-12 sm:pt-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 text-center sm:px-8">
          <IconTile label={c.numeral} tone={c.tone} size="lg" />
          <h1 className="text-[clamp(2rem,8vw,3.25rem)] font-extrabold leading-tight tracking-tight">
            {c.name} <span className="text-shine">E-Books</span>
          </h1>
          <p className="max-w-xl text-lg text-muted">
            {isTwelve
              ? "Sample Papers for every subject, plus Notes for your stream: PCB or PCM."
              : "Notes for Maths, Science & Social Science, plus Sample Papers for exam practice."}
          </p>

          {(isTwelve || papers.length > 0) && (
            <nav className="mt-2 flex flex-wrap justify-center gap-2 sm:gap-3">
              {jumpLinks.map((s) => (
                <Link
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded-full border border-line bg-white/[0.04] px-4 py-2 text-sm font-semibold sm:px-5 transition hover:border-brand/50 hover:text-brand"
                >
                  {s.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 flex justify-center">
          <Badge dot>Sample books for preview — real books coming soon</Badge>
        </div>

        {isTwelve ? (
          <div className="space-y-20">
            {papers.length > 0 && <PapersSection papers={papers} />}
            {order.map((s) => (
              <section key={s} id={s} className="scroll-mt-32">
                <SlashAccent />
                <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{streams[s].name} Notes</h2>
                  <p className="pb-1 text-sm font-medium uppercase tracking-[0.15em] text-muted">
                    {streams[s].full}
                  </p>
                </div>
                <BookGrid items={booksFor("class-12", s)} />
              </section>
            ))}
          </div>
        ) : (
          <div className="space-y-20">
            <section id="notes" className="scroll-mt-32">
              <SlashAccent />
              <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Notes</h2>
                <p className="pb-1 text-sm font-medium uppercase tracking-[0.15em] text-muted">
                  Chapter-wise e-books · ₹99 each
                </p>
              </div>
              <BookGrid items={booksFor(klass as Klass)} />
            </section>

            {papers.length > 0 && <PapersSection papers={papers} />}
          </div>
        )}

        {bundles
          .filter((b) => b.klass === klass)
          .map((b) => (
            <BundleOffer key={b.slug} bundle={b} />
          ))}
      </div>
    </>
  );
}
