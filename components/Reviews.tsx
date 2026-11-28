// Student reviews.
// IMPORTANT: entries marked sample:true are design placeholders. Replace them with
// real reviews from verified buyers (and remove sample:true) before public launch.
import { contact, WhatsAppLogo } from "./brand";
import { Star } from "./icons";
import { SectionHeading, type Tone } from "./ui";

type Review = {
  name: string;
  result: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  tone: Tone;
  sample: boolean;
};

export const reviews: Review[] = [
  {
    name: "Rahul Sharma",
    result: "Class 10 · Science",
    rating: 5,
    text: "Sir ne har chapter itna simple kar diya ki pehli baar Science samajh aayi. Cheat sheets exam se ek din pehle revision ke liye best thi!",
    tone: "blue",
    sample: true,
  },
  {
    name: "Priya Verma",
    result: "Class 10 · Mathematics",
    rating: 4,
    text: "Formulas aur solved examples ekdum to-the-point hai. Bas thode aur practice questions hote toh perfect hota.",
    tone: "purple",
    sample: true,
  },
  {
    name: "Aditya Singh",
    result: "Class 10 · Social Science",
    rating: 5,
    text: "History ke dates aur Geography ke maps yaad karna mushkil tha, Hinglish wale notes se sab clear ho gaya. Value for money hai.",
    tone: "orange",
    sample: true,
  },
  {
    name: "Sneha Kumari",
    result: "Class 10 · Combo",
    rating: 4,
    text: "₹199 mein teeno books mil gayi. Phone pe padhna easy hai, bas login karo aur My Purchases mein sab mil jaata hai.",
    tone: "green",
    sample: true,
  },
];

const avatarTone: Record<Tone, string> = {
  blue: "from-sky-400 to-blue-600",
  purple: "from-fuchsia-400 to-purple-600",
  orange: "from-orange-400 to-red-500",
  green: "from-green-400 to-emerald-600",
  yellow: "from-yellow-300 to-amber-500",
  pink: "from-pink-400 to-rose-600",
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i <= rating ? "fill-brand text-brand" : "text-white/20"}`}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  const anySample = reviews.some((r) => r.sample);
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="What Students Say"
          subtitle="Honest words from students who studied with Score Mantra."
          align="center"
        />
        {anySample && (
          <p className="mx-auto mt-4 max-w-xl text-center text-xs text-faint">
            Sample reviews shown for design preview. Real reviews from verified buyers will replace these.
          </p>
        )}

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="reveal relative flex h-full flex-col rounded-card border border-line bg-white/[0.02] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-6"
            >
              {r.sample && (
                <span className="absolute right-4 top-4 rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-faint">
                  Sample
                </span>
              )}
              <Stars rating={r.rating} />
              <span aria-hidden="true" className="mt-4 text-4xl font-extrabold leading-none text-brand/40">
                &ldquo;
              </span>
              <blockquote className="-mt-2 flex-1 leading-relaxed text-muted">{r.text}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ${avatarTone[r.tone]}`}
                >
                  {r.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span>
                  <span className="block font-semibold">{r.name}</span>
                  <span className="block text-xs text-faint">{r.result}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted">Studied with Score Mantra? We&apos;d love to hear from you.</p>
          <a
            href={`https://wa.me/918809841302?text=${encodeURIComponent("Hi Score Mantra team, here is my review: ")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-5 text-sm font-semibold text-green-100 transition hover:border-green-400/60 hover:bg-green-500/15"
          >
            <WhatsAppLogo className="h-5 w-5 text-[#25D366]" />
            Share your review on WhatsApp
          </a>
          <span className="sr-only">{contact.whatsappDisplay}</span>
        </div>
      </div>
    </section>
  );
}
