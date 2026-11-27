import { ArrowRight } from "@/components/icons";
import { Button, SlashAccent } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center py-20">
      <div className="mx-auto flex max-w-lg flex-col items-center px-5 text-center">
        <SlashAccent />
        <p className="text-7xl font-extrabold tracking-tight text-brand">404</p>
        <h1 className="mt-4 text-2xl font-bold">This page isn&apos;t ready yet</h1>
        <p className="mt-3 text-muted">It may still be under construction, or the link is wrong.</p>
        <Button href="/" className="mt-8" iconRight={ArrowRight}>Back to home</Button>
      </div>
    </section>
  );
}
