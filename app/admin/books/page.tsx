import Link from "next/link";
import { sampleCatalog } from "@/lib/catalog";
import { publicFileUrl } from "@/lib/data";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";

export default async function AdminBooks() {
  if (!hasAdminKey()) return <p className="text-muted">Add the secret key to manage books.</p>;
  const { data } = await createAdminClient()
    .from("books")
    .select("id, slug, title, subject, klass, kind, price, published, cover_path, preview_path, pdf_path, sort")
    .order("klass")
    .order("sort")
    .order("title");
  const books = data ?? [];
  const saved = new Set(books.map((b) => b.slug as string));
  const missing = sampleCatalog.books
    .filter((b) => !saved.has(b.slug))
    .sort((a, b) => a.klass.localeCompare(b.klass) || a.kind.localeCompare(b.kind) || a.subject.localeCompare(b.subject));

  const tick = (ok: unknown, label: string) => (
    <span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${ok ? "bg-green-500/15 text-green-300" : "bg-white/[0.05] text-faint"}`}>
      {ok ? "✓" : "✗"} {label}
    </span>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Books &amp; sample papers</h2>
          <p className="text-sm text-muted">Only books with a PDF uploaded can be bought.</p>
        </div>
        <Link href="/admin/books/new" className="inline-flex h-11 items-center rounded-xl bg-brand px-5 font-bold text-ink hover:bg-brand-strong">
          + Add book
        </Link>
      </div>

      {books.length === 0 ? (
        <p className="mt-8 text-muted">No books yet. Tap &quot;Add book&quot;.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {books.map((b) => {
            const cover = publicFileUrl("covers", b.cover_path as string | null);
            return (
              <li key={b.id as string} className="flex gap-4 rounded-card border border-line bg-white/[0.02] p-3 sm:p-4">
                <div className="h-20 w-14 shrink-0 overflow-hidden rounded-md bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {cover ? <img src={cover} alt="" className="h-full w-full object-cover" /> : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{b.title as string}</p>
                  <p className="text-xs text-faint">
                    {b.klass === "class-10" ? "Class 10" : "Class 12"} · {b.kind === "notes" ? "Notes" : "Sample paper"} ·{" "}
                    ₹{b.price as number} · /{b.slug as string}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {tick(b.published, b.published ? "Live" : "Hidden")}
                    {tick(b.cover_path, "Cover")}
                    {tick(b.preview_path, "Preview")}
                    {tick(b.pdf_path, "Full PDF")}
                  </div>
                </div>
                <Link
                  href={`/admin/books/${b.id as string}`}
                  className="self-center rounded-lg border border-line px-3 py-2 text-sm font-semibold hover:bg-white/[0.06]"
                >
                  Edit
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {missing.length > 0 && (
        <div className="mt-12">
          <h3 className="text-base font-bold">Not added yet ({missing.length})</h3>
          <p className="text-sm text-muted">
            These show as &quot;Coming soon&quot; on the website. Tap Set up, upload the PDF, set the price, and tick
            &quot;Show on website&quot; to make it live.
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {missing.map((b) => (
              <li key={b.slug} className="flex items-center gap-3 rounded-xl border border-dashed border-line bg-white/[0.02] px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{b.title}</p>
                  <p className="text-xs text-faint">
                    {b.klass === "class-10" ? "Class 10" : "Class 12"} · {b.kind === "notes" ? "Notes" : "Sample papers"}
                    {b.streams?.length ? ` · ${b.streams.map((s) => s.toUpperCase()).join(", ")}` : ""}
                  </p>
                </div>
                <Link
                  href={`/admin/books/new?template=${b.slug}`}
                  className="shrink-0 rounded-lg bg-white px-3 py-2 text-xs font-bold text-ink hover:bg-zinc-200"
                >
                  Set up
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
