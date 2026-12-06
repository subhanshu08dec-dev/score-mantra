// Catalogue types, the starter (sample) catalogue, and pure pricing helpers.
// Real books come from the database (lib/data.ts). If the database has no
// published books yet, the sample catalogue below is shown instead.
import type { Tone } from "@/components/ui";

export type Stream = "pcb" | "pcm" | "commerce" | "arts";
export type Klass = "class-10" | "class-12";

export type Book = {
  slug: string;
  title: string;
  subject: string;
  klass: Klass;
  kind: "notes" | "sample-paper";
  streams?: Stream[];
  price: number;
  mrp: number;
  cover?: string; // image URL
  previewUrl?: string; // public preview PDF URL
  description?: string;
  chapters?: string[];
  tone: Tone;
  dummy: boolean; // sample data, not a real product yet
  comingSoon?: boolean; // shown but not purchasable
  /** Placeholder rating for design preview. Real ratings will come from verified-buyer reviews. */
  sampleRating?: number;
};

export type Bundle = {
  slug: string;
  title: string;
  short?: string;
  klass: Klass;
  books: string[]; // book slugs
  price: number;
};

export type Catalog = { books: Book[]; bundles: Bundle[]; source: "database" | "sample" };

export const classes = {
  "class-10": { name: "Class 10", numeral: "X", tone: "purple" as Tone, blurb: "Notes & Sample Papers" },
  "class-12": { name: "Class 12", numeral: "XII", tone: "green" as Tone, blurb: "Sample Papers & Notes (PCB / PCM)" },
};

export const streams: Record<Stream, { name: string; full: string; tone: Tone }> = {
  pcb: { name: "PCB", full: "Physics · Chemistry · Biology", tone: "green" },
  pcm: { name: "PCM", full: "Physics · Chemistry · Mathematics", tone: "blue" },
  commerce: { name: "Commerce", full: "Accountancy · Business Studies · Economics", tone: "orange" },
  arts: { name: "Arts", full: "History · Political Science · Geography", tone: "pink" },
};

/** Class 12 stream groups shown on the stream picker. Science covers both PCB and PCM. */
export type StreamGroup = "science" | "commerce" | "arts";
/** Which Class 12 stream groups already have a book students can buy. Science is always open. */
export function streamLive(c: Catalog): Record<StreamGroup, boolean> {
  const has = (g: StreamGroup) => c.books.some((b) => b.klass === "class-12" && inStreamGroup(b, g) && isBuyable(b));
  return { science: true, commerce: has("commerce"), arts: has("arts") };
}

/** A book can belong to several groups (e.g. English tagged for all streams). No stream tagged = Science. */
export const inStreamGroup = (b: Book, g: StreamGroup): boolean => {
  const s = b.streams ?? [];
  if (g === "commerce") return s.includes("commerce");
  if (g === "arts") return s.includes("arts");
  return s.length === 0 || s.includes("pcb") || s.includes("pcm");
};

const note = (b: Omit<Book, "kind" | "dummy">): Book => ({ ...b, kind: "notes", dummy: true });
export const NCERT_COMBO_SLUG = "ncert-decoded-combo";
export const NCERT_COMBO_PRICE = 299; // Physics + Chemistry + Biology NCERT Decoded + Maths Sample Papers
export const MATHS_PAPERS_SLUG = "class-12-mathematics-sample-papers";

/** NCERT Decoded (Class 12 Science special): shown on its own page, not in the normal book lists. */
export const isNcertDecoded = (b: Pick<Book, "slug" | "title">) =>
  b.slug.startsWith("ncert-decoded") || /ncert\s*decoded/i.test(b.title);
const ncert = (key: string, subject: string, tone: Tone, streams: Stream[]): Book => ({
  slug: `ncert-decoded-${key}`,
  title: `NCERT Decoded ${subject}`,
  subject,
  klass: "class-12",
  kind: "notes",
  streams,
  price: 0,
  mrp: 0,
  tone,
  dummy: true,
  comingSoon: true,
});
const paper = (slug: string, subject: string, klass: Klass, tone: Tone): Book => ({
  slug,
  title: `${subject} Sample Papers`,
  subject,
  klass,
  kind: "sample-paper",
  price: 0,
  mrp: 0,
  tone,
  dummy: true,
  comingSoon: true,
});

/** Sample catalogue shown until real books are added in the admin dashboard. */
export const sampleCatalog: Catalog = {
  source: "sample",
  books: [
    note({ slug: "class-10-mathematics", title: "Score Mantra Mathematics", subject: "Mathematics", klass: "class-10", price: 99, mrp: 149, cover: "/covers/maths.webp", tone: "blue", sampleRating: 4.3 }),
    note({ slug: "class-10-science", title: "Score Mantra Science", subject: "Science", klass: "class-10", price: 99, mrp: 149, cover: "/covers/science.webp", tone: "blue", sampleRating: 4.5 }),
    note({ slug: "class-10-social-science", title: "Score Mantra Social Science", subject: "Social Science", klass: "class-10", price: 99, mrp: 149, cover: "/covers/social-science.webp", tone: "orange", sampleRating: 4.1 }),
    ncert("physics", "Physics", "blue", ["pcb", "pcm"]),
    ncert("chemistry", "Chemistry", "orange", ["pcb", "pcm"]),
    ncert("biology", "Biology", "green", ["pcb"]),
    paper("class-10-mathematics-sample-papers", "Mathematics", "class-10", "blue"),
    paper("class-10-science-sample-papers", "Science", "class-10", "green"),
    paper("class-12-physics-sample-papers", "Physics", "class-12", "blue"),
    paper("class-12-chemistry-sample-papers", "Chemistry", "class-12", "orange"),
    paper("class-12-biology-sample-papers", "Biology", "class-12", "green"),
    paper("class-12-mathematics-sample-papers", "Mathematics", "class-12", "purple"),
    paper("class-12-english-sample-papers", "English", "class-12", "pink"),
  ],
  bundles: [
    {
      slug: "class-10-combo",
      title: "Class 10 Combo: Maths + Science + Social Science",
      short: "Class 10 Combo (3 books)",
      klass: "class-10",
      books: ["class-10-mathematics", "class-10-science", "class-10-social-science"],
      price: 199,
    },
  ],
};

// ---------- Pure helpers (work in browser and on server) ----------
export const findBook = (c: Catalog, slug: string) => c.books.find((b) => b.slug === slug);
export const findBundle = (c: Catalog, slug: string) => c.bundles.find((b) => b.slug === slug);
export const bundleFullPrice = (c: Catalog, bundle: Bundle) =>
  bundle.books.reduce((sum, s) => sum + (findBook(c, s)?.price ?? 0), 0);

/** Combos that can use the cart coupon. The NCERT Decoded series never gets the coupon. */
export const couponBundles = (c: Catalog, bundles: Bundle[]) =>
  bundles.filter((b) => !b.books.some((s) => { const bk = findBook(c, s); return bk ? isNcertDecoded(bk) : s.startsWith("ncert-decoded"); }));

export const isBuyable = (b?: Book) => Boolean(b && !b.comingSoon && b.price > 0);

/**
 * Price a cart. Any combo whose books are all in the cart
 * (added one by one or as the combo) is charged at the combo price.
 */
export function priceCart(c: Catalog, slugs: string[]) {
  const bookSet = new Set<string>();
  for (const s of slugs) {
    const bundle = findBundle(c, s);
    if (bundle) bundle.books.forEach((b) => isBuyable(findBook(c, b)) && bookSet.add(b));
    else if (isBuyable(findBook(c, s))) bookSet.add(s);
  }
  const priceOf = (s: string) => findBook(c, s)?.price ?? 0;
  const subtotal = [...bookSet].reduce((sum, s) => sum + priceOf(s), 0);
  // Combos can overlap (e.g. PCM, PCB and the full pack share books), so try every
  // non-overlapping mix and keep the cheapest for the student.
  const fits = c.bundles.filter((b) => b.books.length > 0 && b.books.every((s) => bookSet.has(s))).slice(0, 12);
  let appliedBundles: Bundle[] = [];
  let total = subtotal;
  for (let mask = 1; mask < 1 << fits.length; mask++) {
    const chosen = fits.filter((_, i) => mask & (1 << i));
    const used = new Set<string>();
    let clash = false;
    for (const b of chosen) for (const s of b.books) clash = clash || used.has(s), used.add(s);
    if (clash) continue;
    const t = chosen.reduce((sum, b) => sum + b.price, 0) + [...bookSet].filter((s) => !used.has(s)).reduce((sum, s) => sum + priceOf(s), 0);
    if (t < total) {
      total = t;
      appliedBundles = chosen;
    }
  }

  const suggestion = c.bundles
    .filter((b) => !appliedBundles.includes(b))
    .map((b) => ({ bundle: b, missing: b.books.filter((s) => !bookSet.has(s)) }))
    .find((x) => x.missing.length > 0 && x.missing.length < x.bundle.books.length);

  return { books: [...bookSet], appliedBundles, subtotal, total, savings: subtotal - total, suggestion };
}
