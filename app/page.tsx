// SCORE MANTRA — Homepage
import {
  ArrowRight,
  BookOpen,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Lock,
  Star,
} from "@/components/icons";
import {
  Badge,
  Book3D,
  Button,
  ClassCard,
  Container,
  Divider,
  Eyebrow,
  ExamCard,
  FeatureCard,
  IconTile,
  Marquee,
  Section,
  SectionHeading,
  StatGrid,
} from "@/components/ui";
import { AudioIntro } from "@/components/AudioIntro";
import { getCatalog } from "@/lib/data";
import { bundleFullPrice, streamLive, type Catalog } from "@/lib/catalog";
import { DemoNotes } from "@/components/DemoNotes";
import { Reviews } from "@/components/Reviews";

const steps = [
  { icon: GraduationCap, title: "Choose your class", text: "Pick Class 10, or Class 12 PCB / PCM, and find your subject." },
  { icon: Eye, title: "Try free demo notes", text: "Read or download our free demo notes to see the style first." },
  { icon: BookOpen, title: "Buy & read instantly", text: "Pay securely and read right away from ☰ → My Purchases." },
];

const faqs = [
  {
    q: "How do I read a book after buying it?",
    a: "Log in, open the ☰ menu and tap My Purchases. Your book opens in our secure reader on phone, tablet or laptop.",
  },
  {
    q: "Will the book be sent to my email?",
    a: "No. All your books stay safely in your account on this website, so you can't lose them.",
  },
  {
    q: "Can I see the book before buying?",
    a: "Yes. Read or download our free demo notes on the homepage to check the content, language and style first.",
  },
  {
    q: "Are the books based on NCERT?",
    a: "Yes. Every Score Mantra book is 100% NCERT based, with concepts, exam-oriented notes and chapter-wise cheat sheets.",
  },
  {
    q: "What language are the books in?",
    a: "Concepts are explained simply, and the revision format is in easy Hinglish.",
  },
  {
    q: "How can I pay?",
    a: "UPI, debit/credit cards and net banking, all through Razorpay, a secure and trusted Indian payment gateway. Your books unlock in My Purchases as soon as the payment is confirmed.",
  },
  {
    q: "Do combos really save money?",
    a: "Yes. Add all the books of a combo to your cart and the lower combo price is applied automatically. Watch the cart for extra offers too.",
  },
  {
    q: "Can I download or share the books?",
    a: "No. Purchased books are read inside our secure reader, so they stay protected and only you can read them.",
  },
  {
    q: "I need help with my order. Whom do I contact?",
    a: "Message us on WhatsApp or Telegram from the Contact Us page. Share your registered email or order ID.",
  },
];

export const dynamic = "force-dynamic";

/** Offer banner for a class card, taken live from the combos set in Admin. */
function classOffer(catalog: Catalog, klass: string) {
  const list = catalog.bundles
    .filter((x) => x.klass === klass && x.books.length > 1)
    .sort((a, z) => z.books.length - a.books.length || a.price - z.price);
  // Prefer the notes combo (that's what the banner advertises); otherwise the biggest combo.
  const isNotes = (x: (typeof list)[number]) => x.books.every((s) => catalog.books.find((bk) => bk.slug === s)?.kind === "notes");
  const b = list.find(isNotes) ?? list[0];
  if (!b) return undefined;
  const full = bundleFullPrice(catalog, b);
  return { label: `Combo: ${b.books.length} books for`, price: b.price, was: full > b.price ? full : undefined };
}

export default async function HomePage() {
  const catalog = await getCatalog();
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
          <Badge dot>By Disaster Classes · CBSE 2027</Badge>
          <h1 className="mt-8 whitespace-nowrap text-[clamp(2rem,10vw,4.75rem)] font-extrabold leading-none tracking-tight">
            SCORE <span className="text-shine" data-text="MANTRA">MANTRA</span>
          </h1>
          <AudioIntro />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            Premium e-books &amp; sample papers.
            <br />
            Learn with clarity. Prepare with confidence. Crack your exams.
          </p>
          <div className="mt-10 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Button href="#classes" icon={BookOpen}>Explore E-Books</Button>
            <Button href="#free-demo" variant="secondary" iconRight={Eye}>Free Demo Notes</Button>
          </div>
          <p className="mt-10 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted sm:gap-3 sm:text-xs sm:tracking-[0.35em]">
            Learn <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Prepare{" "}
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Crack
          </p>

          {/* floating 3D e-books */}
          <div className="mt-14 flex items-end justify-center gap-6 sm:gap-12">
            <Book3D
              src="/covers/maths.webp"
              alt="Score Mantra Mathematics e-book cover"
              angle={-32}
              delay={-1}
              priority
              className="hidden [--t:18px] [--w:120px] sm:block sm:[--t:24px] sm:[--w:160px]"
            />
            <Book3D
              src="/covers/science.webp"
              alt="Score Mantra Science e-book cover"
              angle={-24}
              delay={-3.5}
              priority
              className="[--t:22px] [--w:150px] sm:[--t:28px] sm:[--w:200px]"
            />
            <Book3D
              src="/covers/social-science.webp"
              alt="Score Mantra Social Science e-book cover"
              angle={-16}
              delay={-5.5}
              priority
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
            <ClassCard href="/class/class-10" numeral="X" title="Class 10" meta="Maths · Science · SST" tags={["Notes", "Sample Papers"]} tone="purple" offer={classOffer(catalog, "class-10")} />
            <ClassCard href="/class/class-12" numeral="XII" title="Class 12" meta="Choose your stream" tone="green" offer={classOffer(catalog, "class-12")} streamList={[
              { name: "Science", sub: "PCB · PCM", kind: "science", live: streamLive(catalog).science },
              { name: "Commerce", sub: "Accounts · BST · Eco", kind: "commerce", live: streamLive(catalog).commerce },
              { name: "Arts", sub: "History · Pol. Sci.", kind: "arts", live: streamLive(catalog).arts },
            ]} />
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
              { value: "100%", label: "NCERT based" },
              { value: "₹99", label: "Per book" },
              { value: "2027", label: "Board exam ready" },
              { value: "Hinglish", label: "Revision format" },
            ]}
          />
        </div>
      </section>

      {/* Free demo notes */}
      <DemoNotes />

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
          <FeatureCard icon={Eye} title="Free Demo Notes" tone="orange">
            Read or download free demo notes so you know exactly what Score Mantra notes look like.
          </FeatureCard>
          <FeatureCard icon={Download} title="Instant Access" tone="green">
            Your book unlocks in My Purchases the moment payment is confirmed. Read it right away.
          </FeatureCard>
          <FeatureCard icon={Lock} title="Secure Payments" tone="yellow">
            UPI, cards and net banking through a trusted Indian payment gateway.
          </FeatureCard>
          <FeatureCard icon={FileText} title="Chapter-wise Cheat Sheets" tone="pink">
            One-glance summaries of every chapter for quick revision before the exam.
          </FeatureCard>
        </div>
      </Section>

      <Divider />

      <Divider />

      {/* 5. How it works */}
      <Section>
        <SectionHeading
          title="How Score Mantra Works"
          subtitle="From choosing your book to reading it, in three simple steps."
          align="center"
        />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map(({ icon, title, text }, i) => (
            <li key={title} className="reveal relative h-full rounded-card border border-line bg-white/[0.02] p-6 sm:p-7">
              <span className="absolute right-5 top-4 text-5xl font-extrabold text-white/[0.06]">0{i + 1}</span>
              <IconTile icon={icon} tone={(["blue", "yellow", "green"] as const)[i]} />
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Divider />

      {/* Reviews */}
      <Reviews />

      {/* 6. Combo teaser */}
      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="reveal relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-[#2a2108] via-[#141006] to-[#0a0a0b] p-6 text-center sm:p-12">
            <div aria-hidden="true" className="aurora -left-16 -top-16 h-64 w-64 bg-brand/20" />
            <p className="relative text-xs font-bold uppercase tracking-[0.25em] text-brand">Class 10 combo</p>
            <h2 className="relative mx-auto mt-3 max-w-2xl text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Maths + Science + Social Science for just <span className="text-shine" data-text="₹199">₹199</span>
            </h2>
            <p className="relative mt-3 text-muted">₹99 each, or all three together and save ₹98.</p>
            <Button href="/class/class-10" variant="brand" className="relative mt-8" iconRight={ArrowRight}>
              View Class 10 Books
            </Button>
          </div>
        </Container>
      </section>

      <Divider />

      {/* 7. FAQ */}
      <Section id="faq">
        <SectionHeading title="Frequently Asked Questions" align="center" />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-line rounded-card border border-line bg-white/[0.02]">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5 sm:px-6">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left font-semibold">
                {f.q}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-brand transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="-mt-1 pb-5 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* 8. Final call to action */}
      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="reveal rounded-3xl border border-line bg-gradient-to-b from-[#0f1d42] to-[#0a0a0b] p-8 text-center sm:p-14">
            <h2 className="mx-auto max-w-2xl text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl">
              Start scoring more, <span className="text-brand">today</span>.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-muted">
              Try the free demo notes first. Buy only when you are sure.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/class/class-10" icon={BookOpen}>Class 10 Books</Button>
              <Button href="/class/class-12" variant="ghost" iconRight={ArrowRight}>Class 12 (PCB / PCM)</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
