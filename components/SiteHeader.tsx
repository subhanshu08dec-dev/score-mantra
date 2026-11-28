import Image from "next/image";
import Link from "next/link";
import { Container } from "./ui";
import { BookOpen, Close, LogIn, Menu } from "./icons";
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
    <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-3" aria-label="Score Mantra home">
      <Image src="/logo-mark.png" alt="" width={327} height={183} priority className="h-6 w-auto sm:h-8" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="text-[15px] font-extrabold tracking-wide sm:text-lg">
          SCORE <span className="text-brand">MANTRA</span>
        </span>
        <span className="mt-1 text-[8.5px] font-medium uppercase tracking-[0.2em] text-faint sm:text-[10px] sm:tracking-[0.25em]">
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
      <Container className="flex h-16 items-center justify-between gap-3">
        <Logo />

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-text">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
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
          <details className="group relative lg:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-line bg-white/[0.03] transition hover:bg-white/[0.08]"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5 group-open:hidden" />
              <Close className="hidden h-5 w-5 group-open:block" />
            </summary>
            <nav className="absolute right-0 top-12 w-60 overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/60">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-muted transition hover:bg-white/[0.05] hover:text-text"
                >
                  {l.label}
                </Link>
              ))}
              <div className="my-2 border-t border-line" />
              <Link
                href="/my-purchases"
                className="flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-semibold text-brand transition hover:bg-brand/10"
              >
                <BookOpen className="h-4 w-4" />
                My Purchases
              </Link>
              <Link
                href="/login"
                className="flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-medium text-muted transition hover:bg-white/[0.05] hover:text-text"
              >
                <LogIn className="h-4 w-4" />
                Login / Sign up
              </Link>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
