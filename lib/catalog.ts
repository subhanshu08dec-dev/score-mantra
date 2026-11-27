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
};

export const classes = {
  "class-10": { name: "Class 10", numeral: "X", tone: "purple" as Tone, blurb: "Board exam e-books & sample papers" },
  "class-12": { name: "Class 12", numeral: "XII", tone: "green" as Tone, blurb: "PCB & PCM streams" },
};

export const streams: Record<Stream, { name: string; full: string; tone: Tone }> = {
  pcb: { name: "PCB", full: "Physics · Chemistry · Biology", tone: "green" },
  pcm: { name: "PCM", full: "Physics · Chemistry · Mathematics", tone: "blue" },
};

export const books: Book[] = [
  // ---------- Class 10 ----------
  { slug: "class-10-mathematics", title: "Score Mantra Mathematics", subject: "Mathematics", klass: "class-10", price: 149, mrp: 299, cover: "/books/maths.webp", tone: "blue", dummy: true },
  { slug: "class-10-science", title: "Score Mantra Science", subject: "Science", klass: "class-10", price: 149, mrp: 299, cover: "/books/science.webp", tone: "blue", dummy: true },
  { slug: "class-10-social-science", title: "Score Mantra Social Science", subject: "Social Science", klass: "class-10", price: 149, mrp: 299, cover: "/books/social-science.webp", tone: "orange", dummy: true },
  { slug: "class-10-english", title: "Score Mantra English", subject: "English", klass: "class-10", price: 99, mrp: 199, tone: "pink", dummy: true },
  { slug: "class-10-hindi", title: "Score Mantra Hindi", subject: "Hindi", klass: "class-10", price: 99, mrp: 199, tone: "yellow", dummy: true },

  // ---------- Class 12 ----------
  { slug: "class-12-physics", title: "Score Mantra Physics", subject: "Physics", klass: "class-12", streams: ["pcb", "pcm"], price: 199, mrp: 399, tone: "blue", dummy: true },
  { slug: "class-12-chemistry", title: "Score Mantra Chemistry", subject: "Chemistry", klass: "class-12", streams: ["pcb", "pcm"], price: 199, mrp: 399, tone: "orange", dummy: true },
  { slug: "class-12-biology", title: "Score Mantra Biology", subject: "Biology", klass: "class-12", streams: ["pcb"], price: 199, mrp: 399, tone: "green", dummy: true },
  { slug: "class-12-mathematics", title: "Score Mantra Mathematics", subject: "Mathematics", klass: "class-12", streams: ["pcm"], price: 199, mrp: 399, tone: "purple", dummy: true },
  { slug: "class-12-english", title: "Score Mantra English", subject: "English", klass: "class-12", streams: ["pcb", "pcm"], price: 129, mrp: 249, tone: "pink", dummy: true },
];

export function booksFor(klass: Book["klass"], stream?: Stream) {
  return books.filter((b) => b.klass === klass && (!stream || b.streams?.includes(stream)));
}
