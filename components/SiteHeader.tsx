import Image from "next/image";
import Link from "next/link";
import { Container } from "./ui";
import { BookOpen } from "./icons";
import { contact, TelegramLogo, WhatsAppLogo } from "./brand";
import { CartLink } from "./cart";
import { ThemeToggle } from "./ThemeToggle";
import { HeaderAuthButton, MenuLogout } from "./AuthStatus";
import { MobileMenu } from "./MobileMenu";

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
      <Image src="/logo-mark.png" alt="" width={478} height={276} priority className="logo-on-dark h-6 w-auto sm:h-8" />
      <Image src="/logo-mark-dark.png" alt="" width={478} height={276} priority className="logo-on-light h-6 w-auto sm:h-8" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="text-[14px] font-extrabold sm:text-lg sm:tracking-wide">
          SCORE <span className="text-brand">MANTRA</span>
        </span>
        <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.12em] text-faint sm:text-[10px] sm:tracking-[0.25em]">
          by Disaster Classes
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/55 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-saturate-150">
      {/* Top bar */}
      <div className="border-b border-line">
        <Container className="flex h-11 items-center justify-between text-[13px] text-muted sm:text-sm">
          <nav className="flex gap-3 sm:gap-6">
            <Link href="/" className="transition hover:text-text">Home</Link>
            <Link href="/about" className="transition hover:text-text">About Us</Link>
            <Link href="/contact" className="transition hover:text-text">Contact Us</Link>
          </nav>
          <div className="flex items-center gap-3 sm:gap-4">
            <ThemeToggle />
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
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-text">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <HeaderAuthButton />
          <CartLink />

          {/* Mobile menu: closes on any tap outside it */}
          <MobileMenu>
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
            <MenuLogout />
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
