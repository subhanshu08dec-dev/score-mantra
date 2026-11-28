import type { ReactNode } from "react";
import { contact } from "./brand";
import { SlashAccent } from "./ui";

export const LEGAL_UPDATED = "28 November 2026";

export function LegalPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SlashAccent />
        <h1 className="text-[clamp(2rem,7vw,3rem)] font-extrabold leading-tight tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-faint">Last updated: {LEGAL_UPDATED}</p>
        <div className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{intro}</div>
        <div className="legal mt-10 space-y-10">{children}</div>
        <div className="mt-14 rounded-card border border-line bg-white/[0.02] p-5 text-sm text-muted sm:p-6">
          <p className="font-semibold text-text">Contact us</p>
          <p className="mt-2">
            Score Mantra by Disaster Classes · WhatsApp:{" "}
            <a href={contact.whatsappUrl} className="text-brand hover:underline" target="_blank" rel="noopener noreferrer">
              {contact.whatsappDisplay}
            </a>{" "}
            · Telegram:{" "}
            <a href={contact.telegramUrl} className="text-brand hover:underline" target="_blank" rel="noopener noreferrer">
              {contact.telegramHandle}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Clause({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-text sm:text-2xl">
        <span className="mr-2 text-brand">{n}.</span>
        {title}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}
