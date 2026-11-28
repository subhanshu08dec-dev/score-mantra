// PHASE 3 — Design system sample page.
// This page will be replaced by the real Homepage in Phase 4.
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Lock,
  Search,
  Star,
} from "@/components/icons";
import {
  Badge,
  Book3D,
  Button,
  ClassCard,
  Divider,
  Eyebrow,
  ExamCard,
  FeatureCard,
  IconTile,
  Marquee,
  Pill,
  Section,
  SectionHeading,
  StatGrid,
} from "@/components/ui";

const swatches = [
  { name: "Background", hex: "#0A0A0B", className: "bg-ink border border-line" },
  { name: "Surface", hex: "#121214", className: "bg-surface border border-line" },
  { name: "Brand yellow", hex: "#FAC10E", className: "bg-brand" },
  { name: "Action coral", hex: "#F25A4F", className: "bg-cta" },
  { name: "Class 9 blue", hex: "#3B82F6", className: "bg-c9" },
  { name: "Class 10 purple", hex: "#A855F7", className: "bg-c10" },
  { name: "Class 11 orange", hex: "#F97316", className: "bg-c11" },
  { name: "Class 12 green", hex: "#22C55E", className: "bg-c12" },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-brand">{children}</p>
  );
}

export default function DesignSystemPage() {
  return (
    <>
      {/* 1. Hero sample */}
      <section className="relative isolate overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20">
        {/* slow moving glow */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="aurora left-1/2 top-0 h-72 w-72 -translate-x-1/2 bg-brand/20 sm:h-96 sm:w-96" />
          <div
            className="aurora left-[10%] top-24 h-64 w-64 bg-purple-600/25"
            style={{ animationDelay: "-8s", animationDuration: "28s" }}
          />
          <div
            className="aurora right-[5%] top-10 h-56 w-56 bg-blue-600/20"
            style={{ animationDelay: "-14s", animationDuration: "32s" }}
          />
        </div>
        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
          <Badge dot>By Disaster Classes</Badge>
          <h1 className="mt-8 whitespace-nowrap text-[clamp(2rem,10vw,4.75rem)] font-extrabold leading-none tracking-tight">
            SCORE <span className="text-shine">MANTRA</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            Premium e-books &amp; sample papers.
            <br />
            Learn with clarity. Prepare with confidence. Crack your exams.
          </p>
          <div className="mt-10 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Button href="#classes" icon={BookOpen}>Explore E-Books</Button>
            <Button href="#cards" variant="secondary" iconRight={Eye}>Free Previews</Button>
          </div>
          <p className="mt-10 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted sm:gap-3 sm:text-xs sm:tracking-[0.35em]">
            Learn <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Prepare{" "}
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Crack
          </p>

          {/* floating 3D e-books */}
          <div className="mt-14 flex items-end justify-center gap-6 sm:gap-12">
            <Book3D
              src="/books/maths.webp"
              alt="Score Mantra Mathematics e-book cover"
              angle={-32}
              delay={-1}
              className="hidden [--t:18px] [--w:120px] sm:block sm:[--t:24px] sm:[--w:160px]"
            />
            <Book3D
              src="/books/science.webp"
              alt="Score Mantra Science e-book cover"
              angle={-24}
              delay={-3.5}
              priority
              className="[--t:22px] [--w:150px] sm:[--t:28px] sm:[--w:200px]"
            />
            <Book3D
              src="/books/social-science.webp"
              alt="Score Mantra Social Science e-book cover"
              angle={-16}
              delay={-5.5}
              className="[--t:18px] [--w:120px] sm:[--t:24px] sm:[--w:160px]"
            />
          </div>
        </div>
      </section>

      <Marquee
        items={["Mathematics", "Science", "Physics", "Chemistry", "Biology", "English", "Social Science", "Sample Papers"]}
      />
      <div className="h-16" />

      {/* 2. Class cards */}
      <section id="classes" className="pb-16">
        <div className="mx-auto max-w-3xl px-5">
          <Eyebrow icon={GraduationCap}>Choose your class</Eyebrow>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5">
            <ClassCard href="/class/class-10" numeral="X" title="Class 10" meta="E-books & sample papers" tone="purple" />
            <ClassCard href="/class/class-12" numeral="XII" title="Class 12" meta="PCB & PCM streams" tone="green" />
          </div>

          <div className="mt-14">
            <Eyebrow icon={Star}>Competitive exams</Eyebrow>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              <ExamCard href="/exams/jee" short="JEE" title="JEE" meta="Main & Advanced" tone="orange" />
              <ExamCard href="/exams/neet" short="NEET" title="NEET" meta="Medical entrance" tone="pink" />
              <ExamCard href="/exams/cuet" short="CUET" title="CUET" meta="University entrance" tone="blue" />
              <ExamCard href="/exams/ssc" short="SSC" title="SSC" meta="CGL, CHSL & more" tone="yellow" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stats */}
      <section className="pb-8">
        <div className="mx-auto max-w-5xl px-5">
          <StatGrid
            stats={[
              { value: "50+", label: "E-books" },
              { value: "10K+", label: "Students" },
              { value: "2", label: "Classes" },
              { value: "2026-27", label: "Latest syllabus" },
            ]}
          />
          <p className="mt-3 text-center text-xs text-faint">Sample numbers only — real figures come later.</p>
        </div>
      </section>

      {/* 4. Feature cards */}
      <Section id="cards">
        <SectionHeading
          title="Everything You Need"
          subtitle="No fluff, no complications. Just the material that moves your marks."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={BookOpen} title="Chapter-wise E-Books" tone="blue">
            Clear explanations, solved examples and quick revision notes for every chapter.
          </FeatureCard>
          <FeatureCard icon={FileText} title="Sample Papers" tone="purple">
            Exam-pattern papers with detailed solutions to practise like the real thing.
          </FeatureCard>
          <FeatureCard icon={Eye} title="Preview Before You Buy" tone="orange">
            Read free sample pages of every book so you know exactly what you get.
          </FeatureCard>
          <FeatureCard icon={Download} title="Instant Access" tone="green">
            Your e-book is unlocked in your dashboard the moment payment is confirmed.
          </FeatureCard>
          <FeatureCard icon={Lock} title="Secure Payments" tone="yellow">
            UPI, cards and net banking through a trusted Indian payment gateway.
          </FeatureCard>
          <FeatureCard icon={Star} title="Verified Reviews" tone="pink">
            Ratings from students who actually bought the book — never fake reviews.
          </FeatureCard>
        </div>
      </Section>

      <Divider />

      {/* 5. Buttons, badges, icons */}
      <Section>
        <Label>Buttons</Label>
        <div className="flex flex-wrap gap-3">
          <Button href="#" icon={BookOpen}>Primary</Button>
          <Button href="#" variant="brand" iconRight={ArrowRight}>Buy Now · ₹149</Button>
          <Button href="#" variant="secondary" iconRight={Eye}>Secondary</Button>
          <Button href="#" variant="ghost">Ghost</Button>
          <Button href="#" variant="light" size="sm">Small light</Button>
        </div>

        <div className="mt-14">
          <Label>Badges &amp; tags</Label>
          <div className="flex flex-wrap items-center gap-3">
            <Badge dot>New 2026-27 edition</Badge>
            <Badge>
              <CheckCircle className="h-4 w-4 text-green-400" /> Verified purchase
            </Badge>
            <Pill tone="blue">Class 10</Pill>
            <Pill tone="green">Science</Pill>
            <Pill tone="yellow">Bestseller</Pill>
            <Pill tone="pink">-30%</Pill>
          </div>
        </div>

        <div className="mt-14">
          <Label>Icon tiles</Label>
          <div className="flex flex-wrap gap-3">
            <IconTile icon={BookOpen} tone="blue" />
            <IconTile icon={FileText} tone="purple" />
            <IconTile icon={Search} tone="orange" />
            <IconTile icon={Download} tone="green" />
            <IconTile icon={Lock} tone="yellow" />
            <IconTile icon={Star} tone="pink" />
          </div>
        </div>
      </Section>

      <Divider />

      {/* 6. Colours & typography */}
      <Section>
        <Label>Colours</Label>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {swatches.map((s) => (
            <div key={s.name}>
              <div className={`h-20 rounded-xl ${s.className}`} />
              <p className="mt-2 text-sm font-medium">{s.name}</p>
              <p className="text-xs text-faint">{s.hex}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <Label>Typography · Poppins</Label>
          <div className="space-y-4">
            <p className="text-5xl font-extrabold tracking-tight">Heading 1</p>
            <p className="text-3xl font-bold tracking-tight">Heading 2 — section titles</p>
            <p className="text-xl font-semibold">Heading 3 — card titles</p>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              Body text is calm grey on black for comfortable reading on phones, tablets and laptops.
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-faint">Small label text</p>
          </div>
        </div>
      </Section>
    </>
  );
}
