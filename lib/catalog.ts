// TEMPORARY DUMMY CATALOGUE
// Real books, prices and PDFs will come from the database (admin panel) later.
import type { Tone } from "@/components/ui";

export type Stream = "pcb" | "pcm";

export type Book = {
  slug: string;
  title: string;
  subject: string;
  klass: "class-10" | "class-12";
  streams?: Stream[]; // Class 12 only
  price: number;
  mrp: number;
  cover?: string; // real cover image; otherwise a styled placeholder is shown
  tone: Tone;
  dummy: boolean;
  /** Placeholder rating for design preview. Real ratings will come from verified-buyer reviews. */
  sampleRating?: number;
};

export const classes = {
  "class-10": { name: "Class 10", numeral: "X", tone: "purple" as Tone, blurb: "Notes & Sample Papers" },
  "class-12": { name: "Class 12", numeral: "XII", tone: "green" as Tone, blurb: "Sample Papers & Notes (PCB / PCM)" },
};

export const streams: Record<Stream, { name: string; full: string; tone: Tone }> = {
  pcb: { name: "PCB", full: "Physics · Chemistry · Biology", tone: "green" },
  pcm: { name: "PCM", full: "Physics · Chemistry · Mathematics", tone: "blue" },
};

export const books: Book[] = [
  // ---------- Class 10 ----------
  { slug: "class-10-mathematics", title: "Score Mantra Mathematics", subject: "Mathematics", klass: "class-10", price: 99, mrp: 99, cover: "/books/maths.webp", tone: "blue", dummy: true, sampleRating: 4.3 },
  { slug: "class-10-science", title: "Score Mantra Science", subject: "Science", klass: "class-10", price: 99, mrp: 99, cover: "/books/science.webp", tone: "blue", dummy: true, sampleRating: 4.5 },
  { slug: "class-10-social-science", title: "Score Mantra Social Science", subject: "Social Science", klass: "class-10", price: 99, mrp: 99, cover: "/books/social-science.webp", tone: "orange", dummy: true, sampleRating: 4.1 },

  // ---------- Class 12 ----------
  { slug: "class-12-physics", title: "Score Mantra Physics", subject: "Physics", klass: "class-12", streams: ["pcb", "pcm"], price: 199, mrp: 399, tone: "blue", dummy: true, sampleRating: 4.2 },
  { slug: "class-12-chemistry", title: "Score Mantra Chemistry", subject: "Chemistry", klass: "class-12", streams: ["pcb", "pcm"], price: 199, mrp: 399, tone: "orange", dummy: true, sampleRating: 4.0 },
  { slug: "class-12-biology", title: "Score Mantra Biology", subject: "Biology", klass: "class-12", streams: ["pcb"], price: 199, mrp: 399, tone: "green", dummy: true, sampleRating: 4.4 },
  { slug: "class-12-mathematics", title: "Score Mantra Mathematics", subject: "Mathematics", klass: "class-12", streams: ["pcm"], price: 199, mrp: 399, tone: "purple", dummy: true, sampleRating: 4.3 },
  { slug: "class-12-english", title: "Score Mantra English", subject: "English", klass: "class-12", streams: ["pcb", "pcm"], price: 129, mrp: 249, tone: "pink", dummy: true, sampleRating: 4.1 },
];

export type Bundle = {
  slug: string;
  title: string;
  short: string;
  klass: Book["klass"];
  books: string[]; // book slugs
  price: number;
};

export const bundles: Bundle[] = [
  {
    slug: "class-10-combo",
    title: "Class 10 Combo: Maths + Science + Social Science",
    short: "Class 10 Combo (3 books)",
    klass: "class-10",
    books: ["class-10-mathematics", "class-10-science", "class-10-social-science"],
    price: 199,
  },
];

export const getBook = (slug: string) => books.find((b) => b.slug === slug);
export const getBundle = (slug: string) => bundles.find((b) => b.slug === slug);
export const bundleFullPrice = (bundle: Bundle) =>
  bundle.books.reduce((sum, s) => sum + (getBook(s)?.price ?? 0), 0);

/**
 * Price a cart. Any bundle whose books are all in the cart
 * (added one by one or as the combo) is charged at the bundle price.
 */
export function priceCart(slugs: string[]) {
  const bookSet = new Set<string>();
  for (const s of slugs) {
    const bundle = getBundle(s);
    if (bundle) bundle.books.forEach((b) => bookSet.add(b));
    else if (getBook(s)) bookSet.add(s);
  }
  const remaining = new Set(bookSet);
  const appliedBundles: Bundle[] = [];
  for (const bundle of bundles) {
    if (bundle.books.every((b) => remaining.has(b))) {
      appliedBundles.push(bundle);
      bundle.books.forEach((b) => remaining.delete(b));
    }
  }
  const subtotal = [...bookSet].reduce((sum, s) => sum + (getBook(s)?.price ?? 0), 0);
  const total =
    appliedBundles.reduce((sum, b) => sum + b.price, 0) +
    [...remaining].reduce((sum, s) => sum + (getBook(s)?.price ?? 0), 0);

  // Suggest a bundle when the cart already has some (but not all) of its books
  const suggestion = bundles
    .filter((b) => !appliedBundles.includes(b))
    .map((b) => ({ bundle: b, missing: b.books.filter((s) => !bookSet.has(s)) }))
    .find((x) => x.missing.length > 0 && x.missing.length < x.bundle.books.length);

  return { books: [...bookSet], appliedBundles, subtotal, total, savings: subtotal - total, suggestion };
}

export type SamplePaper = {
  slug: string;
  title: string;
  subject: string;
  klass: Book["klass"];
  tone: Tone;
  comingSoon: boolean;
};

export const samplePapers: SamplePaper[] = [
  { slug: "class-10-mathematics-sample-papers", title: "Mathematics Sample Papers", subject: "Mathematics", klass: "class-10", tone: "blue", comingSoon: true },
  { slug: "class-10-science-sample-papers", title: "Science Sample Papers", subject: "Science", klass: "class-10", tone: "green", comingSoon: true },
  { slug: "class-10-social-science-sample-papers", title: "Social Science Sample Papers", subject: "Social Science", klass: "class-10", tone: "orange", comingSoon: true },
  { slug: "class-12-physics-sample-papers", title: "Physics Sample Papers", subject: "Physics", klass: "class-12", tone: "blue", comingSoon: true },
  { slug: "class-12-chemistry-sample-papers", title: "Chemistry Sample Papers", subject: "Chemistry", klass: "class-12", tone: "orange", comingSoon: true },
  { slug: "class-12-biology-sample-papers", title: "Biology Sample Papers", subject: "Biology", klass: "class-12", tone: "green", comingSoon: true },
  { slug: "class-12-mathematics-sample-papers", title: "Mathematics Sample Papers", subject: "Mathematics", klass: "class-12", tone: "purple", comingSoon: true },
  { slug: "class-12-english-sample-papers", title: "English Sample Papers", subject: "English", klass: "class-12", tone: "pink", comingSoon: true },
];

export function booksFor(klass: Book["klass"], stream?: Stream) {
  return books.filter((b) => b.klass === klass && (!stream || b.streams?.includes(stream)));
}
