/** Who is reading a book right now. Kept in server memory (no database setup); resets when the site restarts. */
type Entry = { slug: string; ts: number };
const g = globalThis as unknown as { __presence?: Map<string, Entry> };
const store = (g.__presence ??= new Map<string, Entry>());

export const LIVE_WINDOW_MS = 90_000;

export function ping(userId: string, slug: string) {
  store.set(userId, { slug, ts: Date.now() });
}

export function liveNow() {
  const now = Date.now();
  const perBook = new Map<string, number>();
  let count = 0;
  for (const [id, e] of store) {
    if (now - e.ts > LIVE_WINDOW_MS) {
      store.delete(id);
      continue;
    }
    count++;
    perBook.set(e.slug, (perBook.get(e.slug) ?? 0) + 1);
  }
  return { count, perBook: [...perBook.entries()].map(([slug, n]) => ({ slug, n })).sort((a, b) => b.n - a.n) };
}
