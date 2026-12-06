import type { Metadata } from "next";
import { ArrowRight, CheckCircle, Download, FileText } from "@/components/icons";
import { contact, TelegramLogo, WhatsAppLogo } from "@/components/brand";
import { Badge } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach the Score Mantra team on WhatsApp or join Disaster Classes on Telegram.",
};

const channels = [
  {
    name: "WhatsApp",
    title: "Chat with us",
    detail: contact.whatsappDisplay,
    text: "Questions about a book, payment or download? Message us any time, we're available 24/7.",
    cta: "Open WhatsApp",
    href: contact.whatsappUrl,
    Logo: WhatsAppLogo,
    logoBg: "bg-[#25D366]",
    card: "from-[#0b2c1a] to-[#07180f] border-green-500/25 hover:border-green-400/60",
    button: "bg-[#25D366] text-[#052e16] hover:bg-[#3ee27b]",
  },
  {
    name: "Telegram",
    title: "Join the community",
    detail: contact.telegramHandle,
    text: "Updates, new book launches, study tips and announcements from Disaster Classes.",
    cta: "Join on Telegram",
    href: contact.telegramUrl,
    Logo: TelegramLogo,
    logoBg: "bg-white",
    logoColor: "text-[#229ED9]",
    card: "from-[#0b1f33] to-[#081420] border-sky-500/25 hover:border-sky-400/60",
    button: "bg-[#229ED9] text-white hover:bg-[#35adE6]",
  },
];

const tips = [
  { icon: FileText, text: "Share your registered email or order ID for order-related help." },
  { icon: Download, text: "For download issues, tell us the book name and your device." },
  { icon: CheckCircle, text: "Payment questions? A screenshot of the payment helps us check faster." },
];

export default function ContactPage() {
  return (
    <section className="relative isolate overflow-hidden py-14 sm:py-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora left-[10%] top-10 h-72 w-72 bg-green-600/15" />
        <div
          className="aurora right-[10%] top-20 h-72 w-72 bg-sky-600/20"
          style={{ animationDelay: "-12s", animationDuration: "30s" }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <Badge dot>Contact Us</Badge>
          <h1 className="mt-6 text-[clamp(2.25rem,9vw,3.75rem)] font-extrabold leading-tight tracking-tight">
            We&apos;re here to <span className="text-shine" data-text="help">help</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Have a question about a book, a payment or your account? Message us any time, day or night. Our team is
            available 24/7 and will get back to you as soon as possible.
          </p>
          <p className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-sm font-semibold text-green-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400/70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>
            Support open 24/7
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {channels.map((c) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`reveal group flex flex-col rounded-card border bg-gradient-to-b p-6 transition duration-300 hover:-translate-y-1 sm:p-8 ${c.card}`}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-lg shadow-black/40 ${c.logoBg}`}
                >
                  <c.Logo className={`h-9 w-9 ${c.logoColor ?? "text-white"}`} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{c.name}</p>
                  <h2 className="mt-1 text-2xl font-bold">{c.title}</h2>
                </div>
              </div>
              <p className="mt-6 text-lg font-semibold">{c.detail}</p>
              <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
              <span
                className={`mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl font-semibold transition ${c.button}`}
              >
                {c.cta}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-14 rounded-card border border-line bg-white/[0.02] p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Before you message</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {tips.map(({ icon: IconC, text }) => (
              <li key={text} className="flex gap-3 text-sm leading-relaxed text-muted">
                <IconC className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
