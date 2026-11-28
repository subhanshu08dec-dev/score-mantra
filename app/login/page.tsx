import type { Metadata } from "next";
import { SlashAccent } from "@/components/ui";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Login / Sign up",
  description: "Log in to Score Mantra to buy books and read them in My Purchases.",
};

type Props = { searchParams: Promise<{ next?: string; error?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const sp = await searchParams;
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
  const raw = sp.next ?? "/my-purchases";
  const next = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/my-purchases";
  const initialError = sp.error ? "Google sign-in didn't complete. Please try again." : undefined;

  return (
    <section className="relative isolate overflow-hidden py-12 sm:py-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora left-[10%] top-10 h-72 w-72 bg-brand/15" />
        <div
          className="aurora right-[10%] top-40 h-72 w-72 bg-purple-600/20"
          style={{ animationDelay: "-10s", animationDuration: "30s" }}
        />
      </div>
      <div className="mx-auto w-full max-w-md px-5">
        <div className="mb-8 text-center">
          <SlashAccent />
          <h1 className="text-[clamp(2rem,8vw,2.75rem)] font-extrabold leading-tight tracking-tight">
            Welcome to <span className="text-shine" data-text="Score Mantra">Score Mantra</span>
          </h1>
          <p className="mt-3 text-muted">Log in to buy books and read them anytime in My Purchases.</p>
        </div>
        {!configured && (
          <p className="mb-4 rounded-xl border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 text-center text-sm text-yellow-100">
            Setup note: login settings are not connected to this website yet.
          </p>
        )}
        <LoginForm next={next} initialError={initialError} />
      </div>
    </section>
  );
}
