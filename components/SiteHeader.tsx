import Image from "next/image";
import Link from "next/link";
import { Container } from "./ui";
import { Close, LogIn, Menu } from "./icons";
import { contact, TelegramLogo, WhatsAppLogo } from "./brand";
import { CartLink } from "./cart";

export const navLinks = [
  { href: "/#classes", label: "Classes" },
  { href: "/books", label: "E-Books" },
  { href: "/sample-papers", label: "Sample Papers" },
  { href: "/bundles", label: "Bundles" },
];

const socials = [
  { href: contact.whatsappUrl, label: "WhatsApp", icon: WhatsAppLogo },
  { href: contact.telegramUrl, label: "Telegram", icon: TelegramLogo },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Score Mantra home">
      <Image src="/logo-mark.png" alt="" width={327} height={183} priority className="h-8 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-wide">
          SCORE <span className="text-brand">MANTRA</span>
        </span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.25em] text-faint">
          by Disaster Classes
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-md">
      {/* Top bar */}
      <div className="border-b border-line">
        <Container className="flex h-11 items-center justify-between text-sm text-muted">
          <nav className="flex gap-6">
            <Link href="/about" className="transition hover:text-text">About Us</Link>
            <Link href="/contact" className="transition hover:text-text">Contact Us</Link>
          </nav>
          <div className="flex items-center gap-4">
            {socials.map(({ href, label, icon: IconC }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="transition hover:text-text"
              >
                <IconC className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </Container>
      </div>

      {/* Main bar */}
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-text">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <CartLink />
          <Link
            href="/login"
            aria-label="Login"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-3 text-sm font-semibold text-ink transition hover:bg-zinc-200 sm:px-4"
          >
            <LogIn className="h-4 w-4" />
            <span className="hidden sm:inline">Login</span>
          </Link>

          {/* Mobile menu (works without JavaScript) */}
          <details className="group relative md:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-line bg-white/[0.03] transition hover:bg-white/[0.08]"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5 group-open:hidden" />
              <Close className="hidden h-5 w-5 group-open:block" />
            </summary>
            <nav className="absolute right-0 top-12 w-56 overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/60">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-muted transition hover:bg-white/[0.05] hover:text-text"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
