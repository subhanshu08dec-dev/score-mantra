// Server-side catalogue loading from Supabase, with a safe fallback to the sample catalogue.
import { createClient as createPlainClient } from "@supabase/supabase-js";
import type { Tone } from "@/components/ui";
import { isBuyable, isNcertDecoded, MATHS_PAPERS_SLUG, NCERT_COMBO_PRICE, NCERT_COMBO_SLUG, sampleCatalog, type Book, type Bundle, type Catalog, type Klass, type Stream } from "./catalog";

// Trailing "/" in the setting would create broken "//storage" links — strip it.
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, "");
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const PUBLIC_BOOK_COLUMNS =
  "id, slug, title, subject, klass, streams, kind, price, mrp, description, chapters, cover_path, preview_path, tone, published, sort";

export type BookRow = {
  id: string;
  slug: string;
  title: string;
  subject: string;
  klass: Klass;
  streams: string[] | null;
  kind: "notes" | "sample-paper";
  price: number;
  mrp: number;
  description: string | null;
  chapters: string[] | null;
  cover_path: string | null;
  preview_path: string | null;
  pdf_path?: string | null;
  tone: string;
  published: boolean;
  sort: number;
};

export const publicFileUrl = (bucket: "covers" | "previews", path: string | null | undefined) =>
  path && URL ? `${URL}/storage/v1/object/public/${bucket}/${path.split("/").map(encodeURIComponent).join("/")}` : undefined;

const TONES: Tone[] = ["blue", "purple", "orange", "green", "yellow", "pink"];

export function rowToBook(r: BookRow): Book {
  const sample = sampleCatalog.books.find((b) => b.slug === r.slug);
  return {
    slug: r.slug,
    title: r.title,
    subject: r.subject,
    klass: r.klass,
    kind: r.kind,
    streams: (r.streams ?? []).filter((s): s is Stream => s === "pcb" || s === "pcm" || s === "commerce" || s === "arts"),
    price: r.price,
    mrp: r.mrp || r.price,
    cover: publicFileUrl("covers", r.cover_path) ?? sample?.cover,
    previewUrl: publicFileUrl("previews", r.preview_path),
    description: r.description ?? "",
    chapters: r.chapters ?? [],
    tone: (TONES.includes(r.tone as Tone) ? r.tone : "blue") as Tone,
    dummy: false,
  };
}

/** Public, cookie-free client — safe for cached pages. */
export function publicClient() {
  if (!URL || !KEY) return null;
  return createPlainClient(URL, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}

/**
 * Loads the live catalogue. Books in the database are real products.
 * Sample items not yet in the database are still shown, but as "coming soon" (not buyable).
 * If the database isn't ready, the full sample catalogue is used.
 */
export async function getCatalog(): Promise<Catalog> {
  const supabase = publicClient();
  if (!supabase) return sampleCatalog;
  try {
    const [{ data: rows, error }, { data: bundleRows }] = await Promise.all([
      supabase.from("books").select(PUBLIC_BOOK_COLUMNS).eq("published", true).order("sort").order("title"),
      supabase.from("bundles").select("slug, title, klass, book_slugs, price").eq("published", true),
    ]);
    if (error || !rows || rows.length === 0) return sampleCatalog;

    const books = (rows as BookRow[]).map(rowToBook);
    const have = new Set(books.map((b) => b.slug));
    const placeholders = sampleCatalog.books
      .filter((b) => !have.has(b.slug))
      .map((b) => ({ ...b, comingSoon: true, sampleRating: undefined }));

    const bundles: Bundle[] = (bundleRows ?? []).map((b) => ({
      slug: b.slug as string,
      title: b.title as string,
      klass: b.klass as Klass,
      books: (b.book_slugs as string[]) ?? [],
      price: b.price as number,
    }));

    // NCERT Decoded full pack: one combo of all four subject books, once all four are on sale.
    const ncert = [
      ...["physics", "chemistry", "biology"].map((k) =>
        books.find((b) => isNcertDecoded(b) && isBuyable(b) && (b.slug.includes(k) || b.subject.toLowerCase().includes(k))),
      ),
      books.find((b) => b.slug === MATHS_PAPERS_SLUG && isBuyable(b)),
    ];
    if (ncert.every(Boolean) && !bundles.some((b) => b.slug === NCERT_COMBO_SLUG)) {
      const slugs = ncert.map((b) => b!.slug);
      const covered = bundles.some((b) => slugs.every((s) => b.books.includes(s)));
      if (!covered)
        bundles.push({
          slug: NCERT_COMBO_SLUG,
          title: "NCERT Decoded Combo: Physics + Chemistry + Biology + Maths Sample Papers",
          klass: "class-12",
          books: slugs,
          price: NCERT_COMBO_PRICE,
        });
    }

    return { source: "database", books: [...books, ...placeholders], bundles };
  } catch (err) {
    console.error("[catalog] falling back to sample catalogue", err);
    return sampleCatalog;
  }
}
