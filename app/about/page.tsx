import type { Metadata } from "next";
import Image from "next/image";
import { Caveat } from "next/font/google";
import { BookOpen, CheckCircle, FileText, GraduationCap } from "@/components/icons";
import { BLUR } from "@/lib/blur";
import { Badge, Button, FeatureCard, SectionHeading, SlashAccent } from "@/components/ui";

const handwriting = Caveat({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

export const metadata: Metadata = {
  title: "About Us — Anup Sir & Team",
  description:
    "Score Mantra is created by Anup Kumar (Anup Sir), an expert educator and founder of Disaster Classes, with a team of experienced teachers.",
};

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative isolate overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="aurora left-[15%] top-10 h-72 w-72 bg-brand/15" />
          <div
            className="aurora right-[10%] top-32 h-64 w-64 bg-blue-600/20"
            style={{ animationDelay: "-10s", animationDuration: "30s" }}
          />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-16">
          {/* Photo in a circle with a slowly turning ring */}
          <div className="relative mx-auto h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80">
            <div
              aria-hidden="true"
              className="absolute -inset-4 spin-slow rounded-full about-ring border-2 border-dashed border-brand/40"
            />
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-brand via-amber-500/60 to-blue-600/60" />
            <Image
              src="/team/anup-sir.webp"
              alt="Anup Kumar (Anup Sir), founder of Disaster Classes"
              width={640}
              height={640}
              priority
              quality={75}
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 288px, 224px"
              placeholder="blur"
              blurDataURL={BLUR["/team/anup-sir.webp"]}
              className="relative h-full w-full rounded-full object-cover ring-4 ring-page shadow-[0_0_0_6px_rgb(250_193_14/0.85),0_12px_40px_-8px_rgb(0_0_0/0.35)]"
            />
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold shadow-xl">
              Expert · Founder
            </span>
          </div>

          <div className="text-center lg:text-left">
            <Badge dot>About Us</Badge>
            <h1 className="mt-6 text-[clamp(2.25rem,9vw,3.75rem)] font-extrabold leading-tight tracking-tight">
              Meet <span className="text-shine" data-text="Anup Sir">Anup Sir</span>
            </h1>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.25em] text-faint">
              Anup Kumar · Disaster Classes
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted lg:mx-0">
              Anup Kumar is an expert educator and the founder of Disaster Classes. Teaching students year after
              year, he saw the same thing again and again: students don&apos;t struggle because they can&apos;t
              learn. They struggle because their study material is too long, too confusing, or not written the
              way the board exam actually asks.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-14 px-5 sm:px-8">
          <div>
            <SectionHeading title="It started in the classroom" />
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Anup Sir wanted to help students beyond a single classroom. So he brought together a team of
              dedicated teachers, and with years of teaching experience between them, they began working
              together under Disaster Classes, with one simple aim: make exam preparation clear, honest and
              stress-free for every student.
            </p>
          </div>

          <div>
            <SectionHeading
              title={
                <>
                  Why <span className="text-brand">Score Mantra</span>
                </>
              }
            />
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Before writing a single page, Anup Sir and his team listened to students. Scattered notes, books
              that are too thick to finish, and last-minute panic before exams came up again and again. Score
              Mantra was born from those conversations, as an effort to bring a new revolution in how students
              prepare: everything important, in one place, in a language that feels like a teacher sitting next
              to you.
            </p>
          </div>
        </div>
      </section>

      {/* What makes it different */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            title="What goes into every book"
            subtitle="Made by teachers who know exactly what the board exam expects."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={GraduationCap} title="Concepts first" tone="blue">
              Every topic explained simply, so you understand it instead of memorising it.
            </FeatureCard>
            <FeatureCard icon={CheckCircle} title="100% NCERT based" tone="green">
              Built around NCERT, the foundation of every CBSE board paper.
            </FeatureCard>
            <FeatureCard icon={BookOpen} title="Revision in Hinglish" tone="purple">
              An easy revision format in Hinglish, the way students actually think and talk.
            </FeatureCard>
            <FeatureCard icon={FileText} title="Chapter-wise cheat sheets" tone="orange">
              Quick one-glance summaries for the final days before the exam.
            </FeatureCard>
          </div>
        </div>
      </section>

      {/* Signature */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-line" />
            <SlashAccent className="" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-line" />
          </div>
          <p className="mt-10 text-2xl font-semibold sm:text-3xl">For you, bacho.</p>
          <p className={`${handwriting.className} mt-3 text-5xl text-brand sm:text-6xl`}>~ Anup Sir</p>
          <p className="mt-2 text-sm text-faint">&amp; Team Disaster Classes</p>
          <Button href="/#classes" className="mt-12" icon={BookOpen}>
            Explore Score Mantra
          </Button>
        </div>
      </section>
    </>
  );
}
