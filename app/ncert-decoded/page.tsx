import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/data";
import { isBuyable, type Book } from "@/lib/catalog";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "NCERT Decoded · Score Mantra Special",
  description: "Class 12 Physics, Chemistry, Biology and Maths: every NCERT chapter decoded by Anup Sir, CBSE expert.",
};

const subjects = [
  { key: "physics", name: "Physics", glyph: "⚛", tag: "Concepts · Derivations · Numericals", from: "#1e3a8a", to: "#0b1530", accent: "#60a5fa" },
  { key: "chemistry", name: "Chemistry", glyph: "⚗", tag: "Reactions · Mechanisms · Tricks", from: "#7c2d12", to: "#1f0b05", accent: "#fb923c" },
  { key: "biology", name: "Biology", glyph: "🧬", tag: "Diagrams · Keywords · Line-by-line", from: "#14532d", to: "#06170d", accent: "#4ade80" },
  { key: "math", name: "Maths", glyph: "∑", tag: "Methods · Shortcuts · Solved NCERT", from: "#4c1d95", to: "#12062b", accent: "#c084fc" },
];

const perks = [
  { icon: "📖", title: "Every NCERT line, decoded", text: "Tough lines explained in simple words, chapter by chapter." },
  { icon: "🎯", title: "Board-exam focused", text: "What CBSE actually asks, highlighted so you revise smart." },
  { icon: "⚡", title: "Fast revision", text: "Crisp summaries and key points for the last weeks before exams." },
];

function findBook(books: Book[], key: string) {
  return books.find(
    (b) =>
      b.klass === "class-12" &&
      /ncert\s*decoded/i.test(b.title) &&
      (b.subject.toLowerCase().startsWith(key) || b.title.toLowerCase().includes(key)),
  );
}

export default async function NcertDecodedPage() {
  const { books } = await getCatalog();

  return (
    <div className="nd-root relative overflow-hidden bg-[#07070c] text-white">
      <style>{`
        @keyframes nd-spin { to { transform: rotate(360deg) } }
        @keyframes nd-spin-r { to { transform: rotate(-360deg) } }
        @keyframes nd-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
        @keyframes nd-sheen { 0% { transform: translateX(-150%) skewX(-20deg) } 60%,100% { transform: translateX(250%) skewX(-20deg) } }
        @keyframes nd-twinkle { 0%,100% { opacity: .15 } 50% { opacity: .9 } }
        .nd-orbit { animation: nd-spin 38s linear infinite }
        .nd-orbit > span { animation: nd-spin-r 38s linear infinite }
        .nd-book { transform: perspective(900px) rotateY(-14deg); transition: transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .5s }
        .nd-card:hover .nd-book { transform: perspective(900px) rotateY(0deg) translateY(-8px) }
        .nd-book::after { content:""; position:absolute; inset:0; width:40%; background:linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent); animation: nd-sheen 4.5s ease-in-out infinite }
        .nd-float { animation: nd-float 6s ease-in-out infinite }
        .nd-star { animation: nd-twinkle 3s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .nd-root * { animation: none !important } }
      `}</style>

      {/* starfield + glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#fac10e]/20 blur-[120px]" />
        <div className="absolute top-[45%] -left-32 h-80 w-80 rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="absolute bottom-0 -right-32 h-80 w-80 rounded-full bg-purple-600/20 blur-[110px]" />
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className="nd-star absolute h-1 w-1 rounded-full bg-white"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${(i % 7) * 0.45}s` }}
          />
        ))}
      </div>

      {/* HERO */}
      <section className="relative mx-auto max-w-6xl px-5 pb-10 pt-14 text-center sm:px-8 sm:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#fac10e]/50 bg-[#fac10e]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#fac10e]">
          ✦ Score Mantra Special ✦
        </span>

        {/* orbit emblem */}
        <div className="relative mx-auto mt-8 h-44 w-44 sm:h-52 sm:w-52">
          <div className="absolute inset-0 rounded-full border border-dashed border-white/15" />
          <div className="absolute inset-6 rounded-full border border-white/10" />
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
          <span className="block bg-gradient-to-r from-[#fde68a] via-[#fac10e] to-[#f59e0b] bg-clip-text text-transparent">
            Decoded
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
          Every chapter of NCERT, broken down line by line by <span className="font-semibold text-white">Anup Sir</span>, CBSE
          expert. Understand faster, revise smarter, score higher.
        </p>
      </section>

      {/* BOOKS */}
      <section className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {subjects.map((s) => {
            const book = findBook(books, s.key);
            const live = isBuyable(book);
            const card = (
              <div className="nd-card group flex h-full flex-col items-center rounded-3xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur transition duration-300 hover:border-white/25 hover:bg-white/[0.07] sm:p-6">
                {/* CSS book cover */}
                <div
                  className="nd-book relative aspect-[3/4] w-full max-w-[170px] overflow-hidden rounded-r-xl rounded-l-sm"
                  style={{
                    background: `linear-gradient(150deg, ${s.from}, ${s.to})`,
                    boxShadow: `14px 18px 40px -12px ${s.accent}66, inset 6px 0 0 rgba(0,0,0,.35), inset 9px 0 0 rgba(255,255,255,.08)`,
                  }}
                >
                  <span className="absolute -right-6 -top-6 text-[110px] leading-none opacity-[0.12]" style={{ color: s.accent }}>
                    {s.glyph}
                  </span>
                  <div className="relative flex h-full flex-col justify-between p-3 pl-5 text-left">
                    <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#fac10e]">Score Mantra</span>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-widest text-white/60">NCERT</span>
                      <span className="block text-lg font-black leading-tight">Decoded</span>
                      <span className="mt-1 block h-0.5 w-8 rounded" style={{ background: s.accent }} />
                      <span className="mt-2 block text-sm font-bold" style={{ color: s.accent }}>
                        {s.name}
                      </span>
                    </div>
                    <span className="text-[8px] font-semibold uppercase tracking-widest text-white/50">Class XII · Anup Sir</span>
                  </div>
                </div>

                <h2 className="mt-5 text-lg font-extrabold sm:text-xl">{s.name}</h2>
                <p className="mt-1 text-[11px] leading-snug text-white/55 sm:text-xs">{s.tag}</p>
                <div className="mt-auto pt-4">
                  {live && book ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="text-lg font-black text-[#fac10e]">₹{book.price}</span>
                      {book.mrp > book.price && <span className="text-xs text-white/40 line-through">₹{book.mrp}</span>}
                    </span>
                  ) : (
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/70">
                      Coming soon
                    </span>
                  )}
                </div>
              </div>
            );
            return live && book ? (
              <Link key={s.key} href={`/books/${book.slug}`} className="block">
                {card}
              </Link>
            ) : (
              <div key={s.key}>{card}</div>
            );
          })}
        </div>
      </section>

      {/* PERKS */}
      <section className="relative mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {perks.map((p) => (
            <div key={p.title} className="rounded-2xl border border-[#fac10e]/20 bg-gradient-to-b from-[#fac10e]/[0.07] to-transparent p-5">
              <span className="text-2xl">{p.icon}</span>
              <h3 className="mt-3 font-bold">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/60">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/class/class-12?stream=science"
            className="inline-flex h-12 items-center rounded-xl border border-white/20 px-6 text-sm font-semibold text-white/80 transition hover:border-[#fac10e] hover:text-[#fac10e]"
          >
            ← Back to Science books
          </Link>
        </div>
      </section>
    </div>
  );
}
