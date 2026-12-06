// SCORE MANTRA — reusable UI building blocks.
import Image from "next/image";
import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { BLUR } from "@/lib/blur";
import { ArrowRight } from "./icons";
import { NcertRowLink } from "./NcertRowLink";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/* ---------- Colour themes shared by cards & icon tiles ---------- */
export type Tone = "blue" | "purple" | "orange" | "green" | "yellow" | "pink";

const tones: Record<Tone, { card: string; tile: string; text: string }> = {
  blue: {
    card: "from-[#0f1d42] to-[#0b1229] border-blue-500/25 hover:border-blue-400/50",
    tile: "from-sky-400 to-blue-600",
    text: "text-sky-300",
  },
  purple: {
    card: "from-[#2a0f45] to-[#170a28] border-purple-500/25 hover:border-purple-400/50",
    tile: "from-fuchsia-400 to-purple-600",
    text: "text-fuchsia-300",
  },
  orange: {
    card: "from-[#3a160c] to-[#1f0c07] border-orange-500/25 hover:border-orange-400/50",
    tile: "from-orange-400 to-red-500",
    text: "text-orange-300",
  },
  green: {
    card: "from-[#0b2c1a] to-[#07180f] border-green-500/25 hover:border-green-400/50",
    tile: "from-green-400 to-emerald-600",
    text: "text-green-300",
  },
  yellow: {
    card: "from-[#33280a] to-[#1a1406] border-yellow-500/25 hover:border-yellow-400/50",
    tile: "from-yellow-300 to-amber-500",
    text: "text-yellow-300",
  },
  pink: {
    card: "from-[#3a0f2a] to-[#1f0817] border-pink-500/25 hover:border-pink-400/50",
    tile: "from-pink-400 to-rose-600",
    text: "text-pink-300",
  },
};

/* ---------- Layout ---------- */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Divider() {
  return <hr className="border-0 border-t border-line" />;
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ icon: IconC, children }: { icon?: Icon; children: ReactNode }) {
  return (
    <p className="flex items-center justify-center gap-2.5 text-sm font-medium uppercase tracking-[0.2em] text-muted">
      {IconC && <IconC className="h-5 w-5" />}
      {children}
    </p>
  );
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <SlashAccent />
      <h2 className="text-[1.75rem] font-bold leading-tight tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}

/** Angled yellow stroke taken from the Score Mantra logo. */
export function SlashAccent({ className = "mb-4" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex gap-1.5 ${className}`}>
      <span className="h-1.5 w-8 -skew-x-[35deg] rounded-sm bg-brand" />
      <span className="h-1.5 w-3 -skew-x-[35deg] rounded-sm bg-brand/40" />
    </span>
  );
}

/* ---------- Buttons ---------- */
type ButtonVariant = "primary" | "brand" | "secondary" | "ghost" | "light";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-cta text-white shadow-[0_8px_30px_-8px_rgb(242_90_79/0.6)] hover:bg-cta-strong",
  brand:
    "bg-brand text-ink shadow-[0_8px_30px_-8px_rgb(250_193_14/0.5)] hover:bg-brand-strong",
  secondary:
    "border border-green-500/30 bg-green-500/10 text-green-100 hover:border-green-400/60 hover:bg-green-500/15",
  ghost: "border border-line bg-white/[0.03] text-text hover:border-white/20 hover:bg-white/[0.06]",
  light: "bg-white text-ink hover:bg-zinc-200",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon: IconC,
  iconRight: IconR,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  icon?: Icon;
  iconRight?: Icon;
  className?: string;
}) {
  const sizes = {
    sm: "h-9 px-3.5 text-sm gap-2",
    md: "h-12 px-6 text-base gap-2.5",
    lg: "h-14 px-8 text-lg gap-3",
  };
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-xl font-semibold transition duration-200 active:scale-[0.98] ${sizes[size]} ${buttonStyles[variant]} ${className}`}
    >
      {IconC && <IconC className="h-5 w-5 shrink-0" />}
      {children}
      {IconR && <IconR className="h-5 w-5 shrink-0" />}
    </Link>
  );
}

/* ---------- Small pieces ---------- */
export function IconTile({
  icon: IconC,
  label,
  tone = "blue",
  size = "md",
}: {
  icon?: Icon;
  label?: string;
  tone?: Tone;
  size?: "md" | "lg";
}) {
  const long = (label?.length ?? 0) > 3;
  const s =
    size === "lg"
      ? `h-16 w-16 ${long ? "text-base" : "text-xl"}`
      : `h-12 w-12 ${long ? "text-xs" : "text-base"}`;
  return (
    <span
      className={`inline-flex ${s} items-center justify-center rounded-xl bg-gradient-to-br ${tones[tone].tile} font-extrabold text-white shadow-lg shadow-black/30`}
    >
      {IconC ? <IconC className="h-6 w-6" /> : label}
    </span>
  );
}

export function Badge({ children, dot = false }: { children: ReactNode; dot?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 text-sm font-medium text-text">
      {dot && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
        </span>
      )}
      {children}
    </span>
  );
}

export function Pill({ children, tone = "blue" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span className={`inline-flex items-center rounded-md bg-white/[0.06] px-2 py-0.5 text-xs font-semibold ${tones[tone].text}`}>
      {children}
    </span>
  );
}

/* ---------- Cards ---------- */
export function ClassCard({
  href,
  numeral,
  title,
  meta,
  tags,
  tone,
  offer,
  streamList,
}: {
  href: string;
  numeral: string;
  title: string;
  meta: string;
  tags?: string[];
  tone: Tone;
  offer?: { label: string; price: number; was?: number };
  streamList?: { name: string; sub: string; kind: "science" | "commerce" | "arts" | "ncert"; live: boolean }[];
}) {
  return (
    <Link
      href={href}
      className={`reveal group flex h-full flex-col rounded-card border bg-gradient-to-b p-4 transition duration-300 hover:-translate-y-1 sm:p-6 ${tones[tone].card}`}
    >
      {offer && (
        <div className="-mx-1 -mt-1 mb-4 rounded-xl border border-brand/50 bg-brand/15 px-2.5 py-2 sm:-mx-2 sm:-mt-2">
          <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-brand sm:text-[11px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Offer going on
          </p>
          <p className="mt-1 text-xs font-semibold leading-snug text-text sm:text-sm">
            {offer.label} <span className="font-extrabold text-brand">₹{offer.price}</span>{" "}
            {offer.was && <span className="text-faint line-through">₹{offer.was}</span>}
          </p>
        </div>
      )}
      <IconTile label={numeral} tone={tone} size="lg" />
      <h3 className="mt-4 text-xl font-bold sm:mt-5 sm:text-2xl">{title}</h3>
      <p className="mt-1 text-xs text-muted sm:text-sm">{meta}</p>
      {streamList && (
        <ul className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
          {streamList.map((s) => (
            <li
              key={s.name}
              className={`relative flex items-start gap-2 overflow-hidden rounded-xl border p-2 sm:items-center sm:gap-2.5 sm:px-2.5 ${
                s.kind === "ncert"
                  ? "border-brand/50 bg-brand/10"
                  : s.live
                  ? "border-white/20 bg-white/[0.09]"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ring-1 ring-white/20 sm:h-8 sm:w-8 ${
                  s.kind === "science"
                    ? "bg-gradient-to-br from-emerald-400 to-teal-600"
                    : s.kind === "commerce"
                    ? "bg-gradient-to-br from-amber-400 to-orange-600"
                    : s.kind === "ncert"
                    ? "bg-gradient-to-br from-yellow-300 to-amber-600"
                    : "bg-gradient-to-br from-fuchsia-400 to-rose-600"
                } ${s.live ? "" : "opacity-60"}`}
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {s.kind === "science" && (
                    <>
                      <path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3" />
                      <path d="M7.5 15h9" />
                    </>
                  )}
                  {s.kind === "ncert" && (
                    <>
                      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" />
                      <path d="M4 19a2 2 0 0 1 2-2h13M9 8h6M9 11h4" />
                    </>
                  )}
                  {s.kind === "commerce" && <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />}
                  {s.kind === "arts" && (
                    <>
                      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.6-.2-1-.5-1.4-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2H18a3 3 0 0 0 3-3c0-4.4-4-8.3-9-8.3Z" />
                      <circle cx="7.5" cy="11" r="1" /><circle cx="10.5" cy="7" r="1" /><circle cx="15" cy="7.5" r="1" />
                    </>
                  )}
                </svg>
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <span className="text-[13px] font-bold sm:text-sm">{s.name}</span>
                  {!s.live && (
                    <span className="rounded-full bg-white/10 px-1.5 py-px text-[8px] font-bold uppercase tracking-wide text-muted">
                      Soon
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block text-[10px] leading-snug text-muted sm:text-xs">{s.sub}</span>
              </span>
              {s.kind === "ncert" && <NcertRowLink />}
              {s.kind === "ncert" && (
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-brand/15">
                  <span className="ncert-progress block h-full rounded-full bg-gradient-to-r from-brand to-orange-500" />
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
      {tags && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span
              key={t}
              className={`rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[11px] font-semibold ${tones[tone].text}`}
            >
              {t}
            </span>
          ))}
        </div>
      )}
      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold sm:text-base">
        Get Started
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function FeatureCard({
  icon,
  title,
  children,
  tone = "blue",
}: {
  icon: Icon;
  title: string;
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <div className={`reveal h-full rounded-card border bg-gradient-to-b p-6 transition duration-300 sm:p-7 ${tones[tone].card}`}>
      <IconTile icon={icon} tone={tone} />
      <h3 className="mt-6 text-xl font-semibold sm:text-2xl">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{children}</p>
    </div>
  );
}

export function StatGrid({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`flex flex-col items-center justify-center px-3 py-8 text-center ${
            i % 2 === 1 ? "border-l border-line" : ""
          } ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
        >
          <span className="text-3xl font-bold tracking-tight sm:text-4xl">{s.value}</span>
          <span className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-muted">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export function ExamCard({
  href,
  short,
  title,
  meta,
  tone,
}: {
  href: string;
  short: string;
  title: string;
  meta: string;
  tone: Tone;
}) {
  return (
    <Link
      href={href}
      className={`reveal group relative flex h-full flex-col rounded-card border bg-gradient-to-b p-4 sm:p-5 opacity-80 transition duration-300 hover:-translate-y-1 hover:opacity-100 ${tones[tone].card}`}
    >
      <IconTile label={short} tone={tone} />
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-0.5 text-xs text-muted">{meta}</p>
      <span className="mt-auto w-fit pt-4">
        <span className="block rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand">
          Coming soon
        </span>
      </span>
    </Link>
  );
}

/* ---------- E-book cover (CSS-drawn, reused for real books later) ---------- */
const coverTones: Record<Tone, string> = {
  blue: "from-blue-500 via-blue-700 to-[#0b1229]",
  purple: "from-fuchsia-500 via-purple-700 to-[#170a28]",
  orange: "from-orange-400 via-red-600 to-[#1f0c07]",
  green: "from-green-400 via-emerald-700 to-[#07180f]",
  yellow: "from-yellow-300 via-amber-600 to-[#1a1406]",
  pink: "from-pink-400 via-rose-600 to-[#1f0817]",
};

export function BookCover({
  klass,
  subject,
  tone,
  className = "",
}: {
  klass: string;
  subject: string;
  tone: Tone;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[3/4] overflow-hidden rounded-r-lg rounded-l-sm bg-gradient-to-br shadow-[12px_18px_40px_-12px_rgb(0_0_0/0.8)] ring-1 ring-white/15 ${coverTones[tone]} ${className}`}
    >
      {/* spine */}
      <span className="absolute inset-y-0 left-0 w-2.5 bg-black/30" />
      <span className="absolute inset-y-0 left-2.5 w-px bg-white/25" />
      {/* gloss */}
      <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
      <div className="relative flex h-full flex-col justify-between p-3 pl-5">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/80">
          Score <span className="text-brand">Mantra</span>
        </span>
        <div>
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/70">{klass}</span>
          <span className="block text-base font-extrabold leading-tight text-white">{subject}</span>
          <span className="mt-2 block h-1 w-6 -skew-x-[35deg] bg-brand" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Endless scrolling strip ---------- */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee relative overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="marquee-track flex w-max gap-10">
        {row.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.25em] text-muted"
          >
            {item}
            <span className="h-1.5 w-4 -skew-x-[35deg] bg-brand/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- 3D floating book with real cover image ---------- */
export function Book3D({
  src,
  alt,
  angle = -25,
  delay = 0,
  className = "",
  priority = false,
  children,
}: {
  src?: string;
  children?: ReactNode;
  alt: string;
  angle?: number;
  delay?: number;
  className?: string; // set size with [--w:120px] and thickness with [--t:22px]
  priority?: boolean;
}) {
  const timing = { animationDelay: `${delay}s` };
  return (
    <div className={`book-scene ${className}`}>
      <div className="book3d" style={{ ["--ry" as string]: `${angle}deg`, ...timing }}>
        <div className="book3d-back" />
        <div className="book3d-pages" />
        <div className="book3d-front">
          {src ? (
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 640px) 250px, 160px"
              quality={70}
              priority={priority}
              placeholder={BLUR[src] ? "blur" : "empty"}
              blurDataURL={BLUR[src]}
              className="object-cover"
            />
          ) : (
            children
          )}
        </div>
      </div>
      <div className="book3d-floor" style={timing} />
    </div>
  );
}
