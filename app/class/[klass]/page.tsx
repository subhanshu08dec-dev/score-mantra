import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCard } from "@/components/BookCard";
import { SmartCombo } from "@/components/SmartCombo";
import { SamplePaperCard } from "@/components/SamplePaperCard";
import { Badge, IconTile, SlashAccent } from "@/components/ui";
import { classes, inStreamGroup, isNcertDecoded, isBuyable, streams, type Book, type Klass, type Stream, type StreamGroup } from "@/lib/catalog";
import { getCatalog } from "@/lib/data";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ klass: string }>; searchParams: Promise<{ stream?: string }> };

const groups: { id: StreamGroup; name: string; sub: string; emoji: string; grad: string; glow: string }[] = [
  { id: "science", name: "Science", sub: "PCB / PCM", emoji: "🔬", grad: "from-[#0f3d2a] via-[#0b2a1e] to-[#07170f]", glow: "rgba(34,197,94,0.45)" },
  { id: "commerce", name: "Commerce", sub: "Accounts · BST · Economics", emoji: "📊", grad: "from-[#3d2a0f] via-[#2a1d0b] to-[#170f07]", glow: "rgba(249,115,22,0.4)" },
  { id: "arts", name: "Arts", sub: "History · Pol. Science · Geography", emoji: "🎨", grad: "from-[#3d0f2e] via-[#2a0b20] to-[#170712]", glow: "rgba(236,72,153,0.4)" },
];

function StreamPicker({ live }: { live: Record<StreamGroup, boolean> }) {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      <div aria-hidden="true" className="aurora left-1/2 top-0 h-72 w-72 -translate-x-1/2 bg-brand/15" />
      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <IconTile label="XII" tone="green" size="lg" />
        <h1 className="mt-5 text-[clamp(2rem,8vw,3.25rem)] font-extrabold leading-tight tracking-tight">
          Choose your <span className="text-shine" data-text="stream">stream</span>
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted">Pick your stream and we&apos;ll show only the books you need.</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {groups.map((g, i) => {
            const on = live[g.id];
            const inner = (
              <>
                <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl" style={{ background: g.glow }} />
                {!on && (
                  <span className="absolute right-4 top-4 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/80">
                    Coming soon
                  </span>
                )}
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl shadow-inner transition duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]">
                  {g.emoji}
                </span>
                <span className="relative mt-5 block text-2xl font-extrabold text-white">{g.name}</span>
                <span className="relative mt-1 block text-sm text-white/70">{g.sub}</span>
                <span className={`relative mt-6 inline-flex items-center gap-1.5 text-sm font-bold ${on ? "text-brand" : "text-white/40"}`}>
                  {on ? "Explore books →" : "Launching soon"}
                </span>
              </>
            );
            const cls = `reveal group relative block overflow-hidden rounded-3xl border bg-gradient-to-br p-6 text-left ${g.grad}`;
            return on ? (
              <div key={g.id} className="relative">
                <Link
                  href={`/class/class-12?stream=${g.id}`}
                  style={{ animationDelay: `${i * 80}ms` }}
                  className={`${cls} h-full border-brand/40 shadow-[0_0_34px_-14px_rgba(250,193,14,0.7)] transition duration-300 hover:-translate-y-1.5 hover:border-brand`}
                >
                  {inner}
                </Link>
                {g.id === "science" && (
                  <Link
                    href="/ncert-decoded"
                    className="group/nd absolute right-4 top-4 z-10 overflow-hidden rounded-2xl border border-[#fac10e]/70 bg-gradient-to-br from-[#fac10e] to-[#d99a00] px-3.5 py-2 text-left text-black shadow-[0_8px_28px_-6px_rgba(250,193,14,0.8)] transition duration-300 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/50 transition-all duration-700 group-hover/nd:left-[130%]" />
                    <span className="block text-[8px] font-black uppercase tracking-[0.2em] opacity-70">Score Mantra Special</span>
                    <span className="block text-sm font-black leading-tight">NCERT Decoded ✦</span>
                  </Link>
                )}
                {g.id === "science" && (
                  <span aria-hidden="true" className="pointer-events-none absolute right-[4.7rem] top-[4.4rem] z-10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/emoji/point-up.png" alt="" width={44} height={44} className="point-bob h-11 w-11 drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]" />
                  </span>
                )}
              </div>
            ) : (
              <div key={g.id} aria-disabled="true" className={`${cls} cursor-not-allowed border-white/10 opacity-70 grayscale-[35%]`}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { klass } = await params;
  const c = classes[klass as Klass];
  return { title: c ? `${c.name} E-Books` : "Class" };
}

function SectionTitle({ title, sub, hot = false }: { title: string; sub: string; hot?: boolean }) {
  return (
    <>
      {hot && (
        <p className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-orange-500/40 bg-orange-500/10 py-1 pl-2 pr-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-orange-300">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/emoji/fire.webp" alt="" width={24} height={24} className="h-6 w-6" />
          Best Seller · Top Selling Notes
        </p>
      )}
      <SlashAccent />
      <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <p className="pb-1 text-sm font-medium uppercase tracking-[0.15em] text-muted">
          {sub.split("Hinglish").map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && <span className="font-extrabold text-brand">Hinglish</span>}
            </span>
          ))}
        </p>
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

export default async function ClassPage({ params, searchParams }: Props) {
  const { klass: raw } = await params;
  const { stream: rawStream } = await searchParams;
  const c = classes[raw as Klass];
  if (!c) notFound();
  const klass = raw as Klass;

  const catalog = await getCatalog();
  const isTwelve = klass === "class-12";
  const allInClass = catalog.books.filter((b) => b.klass === klass && !isNcertDecoded(b));
  // Science is always open; Commerce/Arts go live once they have a book you can buy.
  const live: Record<StreamGroup, boolean> = {
    science: true,
    commerce: allInClass.some((b) => inStreamGroup(b, "commerce") && isBuyable(b)),
    arts: allInClass.some((b) => inStreamGroup(b, "arts") && isBuyable(b)),
  };
  const group = groups.find((g) => g.id === rawStream && live[g.id])?.id;
  if (isTwelve && !group) return <StreamPicker live={live} />;
  const inClass = isTwelve ? allInClass.filter((b) => inStreamGroup(b, group!)) : allInClass;
  const groupInfo = groups.find((g) => g.id === group);
  const notes = inClass.filter((b) => b.kind === "notes");
  const papers = inClass.filter((b) => b.kind === "sample-paper");
  const order: Stream[] = ["pcb", "pcm", "commerce", "arts"];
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
  const comboLabel = { pcm: "PCM students", pcb: "PCB students", full: "Full pack" } as const;
  const streamOf = (b: (typeof catalog.bundles)[number]): "pcm" | "pcb" | "full" => {
    const t = `${b.title} ${b.slug}`.toUpperCase();
    if (/\bPCM\b/.test(t)) return "pcm";
    if (/\bPCB\b/.test(t)) return "pcb";
    const subs = b.books.map((s) => inClass.find((x) => x.slug === s)?.subject ?? "");
    const math = subs.includes("Mathematics") || subs.includes("Maths");
    const bio = subs.includes("Biology");
    return math && !bio ? "pcm" : bio && !math ? "pcb" : "full";
  };
  const comboFits = (x: (typeof catalog.bundles)[number]) =>
    x.klass === klass && x.books.length > 1 && x.books.every((s) => inClass.some((bk) => bk.slug === s));
  const bySize = (p: (typeof catalog.bundles)[number], q: (typeof catalog.bundles)[number]) =>
    q.books.length - p.books.length || p.price - q.price;
  const twelveCombos: { k: string; b: (typeof catalog.bundles)[number]; label: string }[] =
    group === "science"
      ? (["pcm", "pcb", "full"] as const).flatMap((k) => {
          const b = catalog.bundles.filter((x) => comboFits(x) && streamOf(x) === k).sort(bySize)[0];
          return b ? [{ k, b, label: comboLabel[k] }] : [];
        })
      : catalog.bundles
          .filter(comboFits)
          .sort(bySize)
          .slice(0, 3)
          .map((b, i) => ({ k: b.slug, b, label: i === 0 ? `${groupInfo?.name} pack` : b.title }));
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
            {c.name}
            {groupInfo && ` ${groupInfo.name}`} <span className="text-shine" data-text="E-Books">E-Books</span>
          </h1>
          <p className="max-w-xl text-lg text-muted">
            {isTwelve && group !== "science"
              ? `Books for ${groupInfo?.name} students.`
              : isTwelve
              ? "Sample Papers for every subject, plus Notes for your stream: PCB or PCM."
              : "Notes for Maths, Science & Social Science, plus Sample Papers for exam practice."}
          </p>
          {isTwelve && (
            <Link href="/class/class-12" className="-mt-1 text-sm font-semibold text-brand underline-offset-4 hover:underline">
              {groupInfo?.emoji} {groupInfo?.name} · Change stream
            </Link>
          )}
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
                  {twelveCombos.map(({ b, label }) => (
                    <SmartCombo key={b.slug} bundle={b} catalog={catalog} label={label} />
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
              <SectionTitle title="Notes" sub="Hinglish · NCERT based notes" hot />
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
