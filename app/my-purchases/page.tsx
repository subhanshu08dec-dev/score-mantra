import type { Metadata } from "next";
import { BookOpen, Eye, Lock, LogIn } from "@/components/icons";
import { Badge, Button, SlashAccent } from "@/components/ui";

export const metadata: Metadata = {
  title: "My Purchases",
  description: "Read the Score Mantra e-books you bought, securely inside the website.",
};

const steps = [
  { icon: LogIn, title: "Log in", text: "Use the same account you bought with." },
  { icon: BookOpen, title: "Open My Purchases", text: "From the ☰ menu, tap My Purchases." },
  { icon: Eye, title: "Read anywhere", text: "Your books open right here, on phone, tablet or laptop." },
];

export default function MyPurchasesPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <SlashAccent />
        <div>
          <Badge dot>Your library</Badge>
        </div>
        <h1 className="mt-6 text-[clamp(2.25rem,9vw,3.5rem)] font-extrabold leading-tight tracking-tight">
          My <span className="text-shine">Purchases</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Every book you buy is saved to your account and opens in our secure reader. No email, no downloads to lose.
        </p>

        <ol className="mt-12 grid gap-4 text-left sm:grid-cols-3">
          {steps.map(({ icon: IconC, title, text }, i) => (
            <li key={title} className="reveal rounded-card border border-line bg-white/[0.02] p-5">
              <span className="text-xs font-bold text-brand">STEP {i + 1}</span>
              <IconC className="mt-3 h-6 w-6 text-text" />
              <p className="mt-3 font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-faint">
          <Lock className="h-4 w-4" />
          Login is being set up. Your books will appear here after purchase.
        </div>
        <Button href="/class/class-10" className="mt-8" icon={BookOpen}>
          Browse books
        </Button>
      </div>
    </section>
  );
}
