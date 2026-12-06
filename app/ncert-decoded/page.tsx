import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/data";
import { AddToCartButton } from "@/components/cart";
import { Book3D } from "@/components/ui";
import { MATHS_PAPERS_SLUG, NCERT_COMBO_PRICE, NCERT_COMBO_SLUG, isBuyable, isNcertDecoded, type Book } from "@/lib/catalog";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "NCERT Decoded · Score Mantra Special",
  description: "Class 12 Physics, Chemistry and Biology NCERT Decoded, plus Maths Sample Papers: NCERT turned into short notes, with 10-year PYQs topic-wise and chapter-wise, heat maps and chapter weightage.",
};

const subjects = [
  { key: "physics", name: "Physics", glyph: "⚛", tag: "Hand-written formula sheet · Hand-written derivations", from: "#1e3a8a", to: "#0b1530", accent: "#60a5fa" },
  { key: "chemistry", name: "Chemistry", glyph: "⚗", tag: "NCERT short notes · 10-year PYQs after every topic", from: "#7c2d12", to: "#1f0b05", accent: "#fb923c" },
  { key: "biology", name: "Biology", glyph: "🧬", tag: "NCERT short notes · PYQ heat maps · Chapter weightage", from: "#14532d", to: "#06170d", accent: "#4ade80" },
  { key: "math", name: "Maths", glyph: "∑", tag: "15 Sample Papers · Board pattern · With solutions", kicker: "15 Sample", heading: "Papers", from: "#4c1d95", to: "#12062b", accent: "#c084fc" },
];

const perks = [
  { icon: "📝", title: "NCERT → short notes", text: "The full NCERT transformed into crisp, easy-to-revise short notes." },
  { icon: "🧩", title: "10-year PYQs after every topic", text: "Finish a topic, then practise its last 10 years of board questions right there." },
  { icon: "📚", title: "PYQs topic-wise & chapter-wise", text: "Ten years of previous-year questions, sorted both ways so nothing is missed." },
  { icon: "🔥", title: "PYQ heat maps", text: "See at a glance which topics CBSE asks again and again." },
  { icon: "📊", title: "Chapter-wise weightage", text: "Know how many marks each chapter carries and plan your time." },
];

// demo heat map (illustrative pattern only)
const heat = [
  [2, 0, 3, 1, 4, 2, 0, 4, 1, 3],
  [0, 1, 2, 3, 2, 0, 3, 1, 4, 2],
  [4, 3, 4, 3, 2, 4, 3, 4, 2, 4],
  [1, 0, 0, 2, 1, 0, 1, 2, 0, 1],
  [2, 3, 1, 2, 4, 3, 4, 2, 3, 1],
];
// low -> high: light green, green, yellow, red, deep red
const heatColor = ["#bbf7d0", "#4ade80", "#fde047", "#ef4444", "#b91c1c"];
const weightColor = (w: number) => (w >= 80 ? "#b91c1c" : w >= 65 ? "#ef4444" : w >= 50 ? "#fde047" : w >= 35 ? "#4ade80" : "#bbf7d0");
const Legend = () => (
  <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-faint">
    <span>Low</span>
    <span className="flex gap-1">
      {heatColor.map((c) => (
        <span key={c} className="h-2.5 w-5 rounded-sm" style={{ background: c }} />
      ))}
    </span>
    <span>High</span>
  </div>
);

const findBook = (books: Book[], key: string) => {
  if (key === "math")
    return (
      books.find((b) => b.slug === MATHS_PAPERS_SLUG) ??
      books.find((b) => b.kind === "sample-paper" && b.klass === "class-12" && b.subject.toLowerCase().startsWith("math"))
    );
  const list = books.filter((b) => isNcertDecoded(b) && (b.slug.includes(key) || b.subject.toLowerCase().includes(key)));
  return list.find((b) => isBuyable(b)) ?? list.find((b) => b.cover) ?? list[0];
};

export default async function NcertDecodedPage() {
  const { books, bundles } = await getCatalog();
  const all = subjects.map((s) => findBook(books, s.key));
  const allLive = all.every((b) => isBuyable(b));
  const combo = bundles.find((b) => all.every((x) => x && b.books.includes(x.slug)) && b.books.length === 4);
  const comboPrice = combo?.price ?? NCERT_COMBO_PRICE;
  const ncertPrices = all.filter((b) => b && isNcertDecoded(b) && isBuyable(b)).map((b) => b!.price);
  const singlePrice = ncertPrices.length ? Math.min(...ncertPrices) : 129;
  const fullPrice = allLive ? all.reduce((sum, b) => sum + b!.price, 0) : singlePrice * 4;
  const saving = Math.max(0, fullPrice - comboPrice);

  return (
    <div className="nd-root relative overflow-hidden">
      <style>{`
        @keyframes nd-spin { to { transform: rotate(360deg) } }
        @keyframes nd-spin-r { to { transform: rotate(-360deg) } }
        @keyframes nd-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
        @keyframes nd-sheen { 0% { transform: translateX(-150%) skewX(-20deg) } 60%,100% { transform: translateX(250%) skewX(-20deg) } }
        @keyframes nd-twinkle { 0%,100% { opacity: .15 } 50% { opacity: .9 } }
        .nd-orbit { animation: nd-spin 38s linear infinite }
        .nd-orbit > span { animation: nd-spin-r 38s linear infinite }
        .nd-float { animation: nd-float 6s ease-in-out infinite }
        .nd-star { animation: nd-twinkle 3s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .nd-root * { animation: none !important } }
      `}</style>

      <div aria-hidden="true" className="aurora left-1/2 top-0 h-80 w-80 -translate-x-1/2 bg-brand/20" />

      {/* HERO */}
      <section className="relative mx-auto max-w-6xl px-5 pb-10 pt-14 text-center sm:px-8 sm:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-brand">
          ✦ Score Mantra Special ✦
        </span>

        {/* orbit emblem */}
        <div className="relative mx-auto mt-8 h-44 w-44 sm:h-52 sm:w-52">
          <div className="absolute inset-0 rounded-full border border-dashed border-line" />
          <div className="absolute inset-6 rounded-full border border-line" />
          <div className="nd-orbit absolute inset-0">
            {subjects.map((s, i) => {
              const a = (i / subjects.length) * Math.PI * 2;
              return (
                <span
                  key={s.key}
                  className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xl backdrop-blur"
                  style={{
                    left: `${50 + 50 * Math.cos(a)}%`,
                    top: `${50 + 50 * Math.sin(a)}%`,
                    background: `${s.accent}22`,
                    borderColor: `${s.accent}88`,
                    color: s.accent,
                    boxShadow: `0 0 22px ${s.accent}55`,
                  }}
                >
                  {s.glyph}
                </span>
              );
            })}
          </div>
          <div className="nd-float absolute inset-10 flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#fac10e] to-[#b8860b] text-black shadow-[0_0_60px_-5px_rgba(250,193,14,.7)]">
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Class</span>
            <span className="text-4xl font-black leading-none">XII</span>
          </div>
        </div>

        <h1 className="mt-8 text-[clamp(2.6rem,11vw,5rem)] font-black leading-[0.95] tracking-tight">
          NCERT
          <br />
          <span className="text-shine" data-text="Decoded">
            Decoded
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          NCERT transformed into short notes, with 10 years of PYQs right after every topic. Understand faster, revise
          smarter, score higher.
        </p>
      </section>

      {/* PRICING */}
      <section className="relative mx-auto max-w-4xl px-5 pb-12 sm:px-8">
        <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-5">
          <div className="flex flex-col justify-center rounded-2xl border border-line bg-surface/80 p-4 text-center shadow-sm sm:col-span-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted">Single book</p>
            <p className="mt-2 text-4xl font-black tracking-tight">
              ₹{singlePrice}
            </p>
            <p className="mt-1 text-xs text-muted">Pick any one subject below</p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border-2 border-brand bg-gradient-to-br from-brand/20 via-brand/[0.07] to-transparent p-4 text-center shadow-[0_0_44px_-14px_rgba(250,193,14,0.8)] sm:col-span-3">
            <span className="inline-block rounded-full bg-brand px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-ink">
              Best value
            </span>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">Combo of all 4 books</p>
            <p className="mt-2 flex items-baseline justify-center gap-3">
              <span className="text-5xl font-black tracking-tight">₹{comboPrice}</span>
              {fullPrice > comboPrice && <span className="text-lg text-faint line-through">₹{fullPrice}</span>}
            </p>
            <p className="mt-1 text-sm font-semibold">Physics + Chemistry + Biology + Maths Sample Papers</p>
            {saving > 0 && (
              <p className="mx-auto mt-2 inline-block rounded-full bg-green-500/15 px-3 py-1 text-xs font-bold text-green-300">
                You save ₹{saving}
              </p>
            )}
            <div className="mx-auto mt-4 max-w-xs">
              {allLive && combo ? (
                <AddToCartButton slug={combo.slug} label="Add Combo to Cart" className="h-11 w-full text-base" />
              ) : (
                <span className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-white/10 text-sm font-bold uppercase tracking-wider text-muted">
                  Coming soon
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BOOKS */}
      <section className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {subjects.map((s, i) => {
            const book = findBook(books, s.key);
            const live = isBuyable(book);
            const Wrap = ({ children }: { children: React.ReactNode }) =>
              live && book ? (
                <Link href={`/books/${book.slug}`} className="flex flex-col items-center">
                  {children}
                </Link>
              ) : (
                <div className="flex flex-col items-center">{children}</div>
              );
            const card = (
              <div className="nd-card group flex h-full flex-col items-center overflow-hidden rounded-3xl border border-line bg-surface/70 p-4 text-center shadow-sm backdrop-blur transition duration-300 hover:border-brand/50 sm:p-6">
                <Wrap>
                <Book3D
                  src={book?.cover}
                  alt={`${s.name} ${"heading" in s ? "Sample Papers" : "NCERT Decoded"} cover`}
                  angle={-22}
                  delay={i * 0.6}
                  className="[--t:18px] [--w:124px] sm:[--t:24px] sm:[--w:164px]"
                >
                  <div className="relative h-full w-full" style={{ background: `linear-gradient(150deg, ${s.from}, ${s.to})` }}>
                    <span className="absolute -right-5 -top-5 text-[96px] leading-none opacity-[0.14]" style={{ color: s.accent }}>
                      {s.glyph}
                    </span>
                    <div className="relative flex h-full flex-col justify-between p-3 pl-5 text-left text-white">
                      <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#fac10e]">Score Mantra</span>
                      <div>
                        <span className="block text-[9px] font-semibold uppercase tracking-widest text-white/60">{"kicker" in s ? s.kicker : "NCERT"}</span>
                        <span className="block text-base font-black leading-tight">{"heading" in s ? s.heading : "Decoded"}</span>
                        <span className="mt-1 block h-0.5 w-7 rounded" style={{ background: s.accent }} />
                        <span className="mt-1.5 block text-sm font-bold" style={{ color: s.accent }}>
                          {s.name}
                        </span>
                      </div>
                      <span className="text-[7px] font-semibold uppercase tracking-widest text-white/50">Class XII · CBSE</span>
                    </div>
                  </div>
                </Book3D>
                <h2 className="mt-5 text-lg font-extrabold sm:text-xl">{s.name}</h2>
                <p className="mt-1 text-[11px] leading-snug text-muted sm:text-xs">{s.tag}</p>
                </Wrap>
                <div className="mt-auto w-full pt-4">
                  {live && book ? (
                    <div className="flex flex-col items-center gap-3">
                      <span className="inline-flex items-center gap-2">
                        <span className="text-xl font-black text-brand">₹{book.price}</span>
                        {book.mrp > book.price && <span className="text-xs text-faint line-through">₹{book.mrp}</span>}
                      </span>
                      <AddToCartButton slug={book.slug} label="Add to Cart" className="h-11 w-full px-3 text-sm" />
                    </div>
                  ) : (
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">
                      Coming soon
                    </span>
                  )}
                </div>
              </div>
            );
            return <div key={s.key}>{card}</div>;
          })}
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <h2 className="text-center text-[clamp(1.6rem,6vw,2.4rem)] font-extrabold tracking-tight">
          What&apos;s <span className="text-shine" data-text="inside">inside</span>
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map((p, i) => (
            <div
              key={p.title}
              className={`rounded-2xl border border-brand/25 bg-gradient-to-b from-brand/[0.08] to-transparent p-5 ${i === 1 ? "lg:col-span-2" : ""}`}
            >
              <span className="text-2xl">{p.icon}</span>
              <h3 className="mt-3 font-bold">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>

        {/* heat map + weightage preview */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface/70 p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">🔥 PYQ heat map</h3>
              <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-faint">Preview</span>
            </div>
            <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[10px] text-muted">
              {heat.map((row, r) => (
                <div key={r} className="contents">
                  <span className="self-center">Topic {r + 1}</span>
                  <div className="grid grid-cols-10 gap-1">
                    {row.map((v, c) => (
                      <span key={c} className="aspect-square rounded-[4px]" style={{ background: heatColor[v] }} />
                    ))}
                  </div>
                </div>
              ))}
              <span />
              <div className="mt-1 flex justify-between text-faint">
                <span>10 yrs ago</span>
                <span>Last year</span>
              </div>
            </div>
            <Legend />
          </div>
          <div className="rounded-2xl border border-line bg-surface/70 p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[15px] font-bold">📊 Chapter-wise weightage</h3>
              <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-faint">Preview</span>
            </div>
            <div className="mt-4 space-y-3">
              {[78, 62, 90, 45, 70].map((w, i) => (
                <div key={i} className="flex items-center gap-3 text-xs">
                  <span className="w-16 shrink-0 text-muted">Chapter {i + 1}</span>
                  <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span className="block h-full rounded-full" style={{ width: `${w}%`, background: weightColor(w) }} />
                  </span>
                </div>
              ))}
            </div>
            <Legend />
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/class/class-12?stream=science"
            className="inline-flex h-12 items-center rounded-xl border border-line px-6 text-sm font-semibold text-muted transition hover:border-brand hover:text-brand"
          >
            ← Back to Science books
          </Link>
        </div>
      </section>
    </div>
  );
}
