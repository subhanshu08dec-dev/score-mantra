import Link from "next/link";
import { Container } from "./ui";
import { Logo, navLinks } from "./SiteHeader";

const columns = [
  { title: "Study", links: navLinks },
  {
    title: "Classes & Exams",
    links: [
      { href: "/class/class-10", label: "Class 10" },
      { href: "/class/class-12", label: "Class 12" },
      { href: "/exams/jee", label: "JEE · Soon" },
      { href: "/exams/neet", label: "NEET · Soon" },
      { href: "/exams/cuet", label: "CUET · Soon" },
      { href: "/exams/ssc", label: "SSC · Soon" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact Us" },
      { href: "/my-purchases", label: "My Purchases" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/refund-policy", label: "Refund Policy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-page/60">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Premium e-books and sample papers to help you learn, prepare and crack your exams.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">{col.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted transition hover:text-text">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Score Mantra by Disaster Classes. All rights reserved.</p>
          <p className="tracking-[0.3em]">LEARN • PREPARE • CRACK</p>
        </Container>
      </div>
    </footer>
  );
}
