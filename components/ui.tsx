// SCORE MANTRA — reusable UI building blocks.
import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { ArrowRight } from "./icons";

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
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-lg leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}

/** Angled yellow stroke taken from the Score Mantra logo. */
export function SlashAccent({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`mb-4 inline-flex gap-1.5 ${className}`}>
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
  tone,
}: {
  href: string;
  numeral: string;
  title: string;
  meta: string;
  tone: Tone;
}) {
  return (
    <Link
      href={href}
      className={`group flex flex-col rounded-card border bg-gradient-to-b p-5 transition duration-300 hover:-translate-y-1 sm:p-6 ${tones[tone].card}`}
    >
      <IconTile label={numeral} tone={tone} size="lg" />
      <h3 className="mt-5 text-2xl font-bold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{meta}</p>
      <span className="mt-6 inline-flex items-center gap-2 font-semibold">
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
    <div className={`rounded-card border bg-gradient-to-b p-6 transition duration-300 sm:p-7 ${tones[tone].card}`}>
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
      className={`group relative flex flex-col rounded-card border bg-gradient-to-b p-5 opacity-80 transition duration-300 hover:-translate-y-1 hover:opacity-100 ${tones[tone].card}`}
    >
      <span className="absolute right-3 top-3 rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand">
        Coming soon
      </span>
      <IconTile label={short} tone={tone} />
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-0.5 text-xs text-muted">{meta}</p>
    </Link>
  );
}
