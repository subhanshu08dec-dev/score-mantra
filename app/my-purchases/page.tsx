import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BookOpen, Lock } from "@/components/icons";
import { Badge, Button, SlashAccent } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "My Purchases",
  description: "Read the Score Mantra e-books you bought, securely inside the website.",
};

export default async function MyPurchasesPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims as Record<string, unknown> | undefined;
  if (!claims) redirect("/login?next=/my-purchases");

  const meta = (claims.user_metadata ?? {}) as Record<string, unknown>;
  const email = String(claims.email ?? "");
  const name = String(meta.full_name || meta.name || email.split("@")[0] || "Student");
  const first = name.split(" ")[0];

  // Phase 8: purchased books will be loaded here from the orders table.
  const purchases: { slug: string; title: string }[] = [];

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-2xl font-extrabold text-ink">
            {first.charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="text-sm text-muted">Welcome back,</p>
            <h1 className="text-[clamp(1.75rem,7vw,2.5rem)] font-extrabold leading-tight tracking-tight">{name}</h1>
            <p className="text-xs text-faint">{email}</p>
          </div>
        </div>

        <div className="mt-10">
          <SlashAccent />
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My <span className="text-brand">Purchases</span>
          </h2>
        </div>

        {purchases.length === 0 && (
          <div className="mt-6 flex flex-col items-center rounded-card border border-dashed border-line bg-white/[0.02] px-6 py-14 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-white/[0.03]">
              <BookOpen className="h-8 w-8 text-muted" />
            </span>
            <p className="mt-5 text-lg font-semibold">No books yet</p>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Books you buy will appear here instantly, ready to read in our secure reader.
            </p>
            <Button href="/class/class-10" className="mt-6" icon={BookOpen}>
              Browse books
            </Button>
            <div className="mt-6">
              <Badge>
                <Lock className="h-4 w-4 text-brand" /> Checkout is being set up
              </Badge>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
