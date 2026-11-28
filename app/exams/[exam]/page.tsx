import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen } from "@/components/icons";
import { Badge, Button, SlashAccent } from "@/components/ui";

const exams: Record<string, { name: string; full: string }> = {
  jee: { name: "JEE", full: "Joint Entrance Examination (Main & Advanced)" },
  neet: { name: "NEET", full: "National Eligibility cum Entrance Test" },
  cuet: { name: "CUET", full: "Common University Entrance Test" },
  ssc: { name: "SSC", full: "Staff Selection Commission — CGL, CHSL & more" },
};

export function generateStaticParams() {
  return Object.keys(exams).map((exam) => ({ exam }));
}

type Props = { params: Promise<{ exam: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam } = await params;
  const e = exams[exam];
  return { title: e ? `${e.name} — Coming Soon` : "Coming Soon" };
}

export default async function ExamComingSoon({ params }: Props) {
  const { exam } = await params;
  const e = exams[exam];
  if (!e) notFound();

  return (
    <section className="flex min-h-[60vh] items-center py-20">
      <div className="mx-auto flex max-w-xl flex-col items-center px-5 text-center">
        <SlashAccent />
        <Badge dot>Coming soon</Badge>
        <h1 className="mt-6 text-[clamp(2.25rem,9vw,3.75rem)] font-extrabold leading-tight tracking-tight">
          {e.name} <span className="text-brand">Resources</span>
        </h1>
        <p className="mt-3 text-sm uppercase tracking-[0.2em] text-faint">{e.full}</p>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          We&apos;re preparing premium {e.name} e-books and sample papers. They&apos;ll be available here very soon.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/#classes" icon={BookOpen}>Browse Class 10 &amp; 12</Button>
          <Button href="/" variant="ghost" iconRight={ArrowRight}>Back to home</Button>
        </div>
      </div>
    </section>
  );
}
