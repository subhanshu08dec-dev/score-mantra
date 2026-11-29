import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCard } from "@/components/BookCard";
import { SmartCombo } from "@/components/SmartCombo";
import { SamplePaperCard } from "@/components/SamplePaperCard";
import { Badge, IconTile, SlashAccent } from "@/components/ui";
import { classes, streams, type Book, type Klass, type Stream } from "@/lib/catalog";
import { getCatalog } from "@/lib/data";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ klass: string }> };


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { klass } = await params;
  const c = classes[klass as Klass];
  return { title: c ? `${c.name} E-Books` : "Class" };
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

function Grid({ items, wide = false }: { items: Book[]; wide?: boolean }) {
  return (
    <div
      className={`mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 ${
        items.length > 3 ? (wide ? "lg:grid-cols-5" : "lg:grid-cols-4") : ""
      }`}
    >
      {items.map((b) =>
        b.kind === "sample-paper" && b.comingSoon ? (
          <SamplePaperCard key={b.slug} paper={b} />
        ) : (
          <BookCard key={b.slug} book={b} />
        ),
      )}
    </div>
  );
}

export default async function ClassPage({ params }: Props) {
  const { klass: raw } = await params;
  const c = classes[raw as Klass];
  if (!c) notFound();
  const klass = raw as Klass;

  const catalog = await getCatalog();
  const inClass = catalog.books.filter((b) => b.klass === klass);
  const notes = inClass.filter((b) => b.kind === "notes");
  const papers = inClass.filter((b) => b.kind === "sample-paper");
  const isTwelve = klass === "class-12";
  const order: Stream[] = ["pcb", "pcm"];
  // One combo per type (the biggest), so nothing repeats.
  const pick = (kind: Book["kind"]) =>
    catalog.bundles
      .filter(
        (b) =>
          b.klass === klass &&
          b.books.length > 1 &&
          b.books.every((slug) => inClass.find((x) => x.slug === slug)?.kind === kind),
      )
      .sort((a, b) => b.books.length - a.books.length || a.price - b.price)[0];
  // Class 12: one combo for PCM, one for PCB and the full pack (told apart by name or by subjects).
  const streamOf = (b: (typeof catalog.bundles)[number]): "pcm" | "pcb" | "full" => {
    const t = `${b.title} ${b.slug}`.toUpperCase();
    if (/\bPCM\b/.test(t)) return "pcm";
    if (/\bPCB\b/.test(t)) return "pcb";
    const subs = b.books.map((s) => inClass.find((x) => x.slug === s)?.subject ?? "");
    const math = subs.includes("Mathematics") || subs.includes("Maths");
    const bio = subs.includes("Biology");
    return math && !bio ? "pcm" : bio && !math ? "pcb" : "full";
  };
  const twelveCombos = (["pcm", "pcb", "full"] as const)
    .map((k) => ({
      k,
      b: catalog.bundles
        .filter((x) => x.klass === klass && x.books.length > 1 && streamOf(x) === k)
        .sort((a, z) => z.books.length - a.books.length || a.price - z.price)[0],
    }))
    .filter((x) => x.b);
  const comboLabel = { pcm: "PCM students", pcb: "PCB students", full: "Full pack" } as const;
  const notesCombo = pick("notes");
  const paperCombo = pick("sample-paper");
  const anySample = inClass.some((b) => b.dummy || b.comingSoon);

  const jumpLinks = isTwelve
    ? [
        ...(papers.length ? [{ id: "sample-papers", label: "Sample Papers" }] : []),
        ...order
          .filter((s) => notes.some((b) => b.streams?.includes(s)))
          .map((s) => ({ id: s, label: `${streams[s].name} Notes` })),
      ]
    : [
        { id: "notes", label: "Notes" },
        ...(papers.length ? [{ id: "sample-papers", label: "Sample Papers" }] : []),
      ];


  const papersSection = papers.length > 0 && (
    <section id="sample-papers" className="scroll-mt-32">
      <SectionTitle title="Sample Papers" sub="Practice in the real exam pattern" />
      <Grid items={papers} wide />
    </section>
  );

  return (
    <>
      <section className="border-b border-line pb-10 pt-12 sm:pt-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 text-center sm:px-8">
          <IconTile label={c.numeral} tone={c.tone} size="lg" />
          <h1 className="text-[clamp(2rem,8vw,3.25rem)] font-extrabold leading-tight tracking-tight">
            {c.name} <span className="text-shine" data-text="E-Books">E-Books</span>
          </h1>
          <p className="max-w-xl text-lg text-muted">
            {isTwelve
              ? "Sample Papers for every subject, plus Notes for your stream: PCB or PCM."
              : "Notes for Maths, Science & Social Science, plus Sample Papers for exam practice."}
          </p>
          <nav className="mt-2 flex flex-wrap justify-center gap-2 sm:gap-3">
            {jumpLinks.map((s) => (
              <Link
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-line bg-white/[0.04] px-4 py-2 text-sm font-semibold transition hover:border-brand/50 hover:text-brand sm:px-5"
              >
                {s.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {anySample && (
          <div className="mb-8 flex justify-center">
            <Badge dot>Some books are coming soon — stay tuned</Badge>
          </div>
        )}

        {isTwelve ? (
          <div className="space-y-20">
            <div className="space-y-8">
              {twelveCombos.length > 0 && (
                <div className="space-y-3">
                  {twelveCombos.map(({ k, b }) => (
                    <SmartCombo key={b.slug} bundle={b} catalog={catalog} label={comboLabel[k]} />
                  ))}
                </div>
              )}
              {papersSection}
            </div>
            {order
              .filter((s) => notes.some((b) => b.streams?.includes(s)))
              .map((s) => (
              <section key={s} id={s} className="scroll-mt-32">
                <SectionTitle title={`${streams[s].name} Notes`} sub={streams[s].full} />
                <Grid items={notes.filter((b) => b.streams?.includes(s))} />
              </section>
            ))}
          </div>
        ) : (
          <div className="space-y-20">
            <section id="notes" className="scroll-mt-32">
              <SectionTitle title="Notes" sub="Chapter-wise e-books" />
              <Grid items={notes} />
            </section>
            {notesCombo && <div className="-mt-12"><SmartCombo bundle={notesCombo} catalog={catalog} /></div>}
            {papersSection && (
              <div className="flex items-center gap-4" role="separator" aria-label="Sample Papers below">
                <span className="h-0.5 flex-1 rounded-full bg-gradient-to-r from-transparent to-brand/70" />
                <span className="rounded-full border-2 border-brand/70 bg-brand/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-brand sm:text-sm">
                  📝 Sample Papers below
                </span>
                <span className="h-0.5 flex-1 rounded-full bg-gradient-to-l from-transparent to-brand/70" />
              </div>
            )}
            <div className="space-y-8">
              {paperCombo && <SmartCombo bundle={paperCombo} catalog={catalog} />}
              {papersSection}
            </div>
          </div>
        )}

      </div>
    </>
  );
}
