"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";
import { deleteBook, saveBook, type BookInput } from "./actions";

const input =
  "h-11 w-full rounded-xl border border-line bg-white/[0.03] px-3.5 text-base text-text placeholder:text-faint focus:border-brand/60 focus:outline-none";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      {hint && <span className="ml-2 text-xs text-faint">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

async function upload(bucket: "covers" | "previews" | "books", file: File, prefix: string) {
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${prefix}-${Date.now()}.${ext}`;
  const { error } = await createClient()
    .storage.from(bucket)
    .upload(path, file, { upsert: false, contentType: file.type || undefined, cacheControl: "3600" });
  if (error) throw new Error(`Upload failed (${bucket}): ${error.message}`);
  return path;
}

export function BookForm({ initial, coverUrl }: { initial: BookInput; coverUrl?: string; previewUrl?: string }) {
  const router = useRouter();
  const [b, setB] = useState<BookInput>(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [cover, setCover] = useState<File | null>(null);
  const [pdf, setPdf] = useState<File | null>(null);
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const set = <K extends keyof BookInput>(k: K, v: BookInput[K]) => setB((x) => ({ ...x, [k]: v }));

  const isNcert = b.slug.startsWith("ncert-decoded-") || b.slug === "ncert-decoded";

  function autoSlug(next: Partial<BookInput>) {
    if (slugTouched) return;
    const m = { ...b, ...next };
    if (isNcert) return set("slug", slugify(`ncert decoded ${m.subject}`));
    set("slug", slugify(`${m.klass} ${m.subject} ${m.kind === "sample-paper" ? "sample papers" : ""}`));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setMsg(null);
    try {
      const slug = b.slug || slugify(`${b.klass} ${b.subject}`);
      const next = { ...b, slug };
      if (cover) {
        setBusy("Uploading cover…");
        next.cover_path = await upload("covers", cover, slug);
      }
      if (pdf) {
        setBusy("Uploading full PDF (this can take a minute)…");
        next.pdf_path = await upload("books", pdf, slug);
      }
      setBusy("Saving…");
      const res = await saveBook(next);
      if (!res.ok) throw new Error(res.error);
      setMsg({ ok: true, text: "Saved! The website updates within a few seconds." });
      setCover(null);
      setPdf(null);
      if (!b.id && res.id) router.replace(`/admin/books/${res.id}`);
      else {
        setB(next);
        router.refresh();
      }
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Could not save." });
    } finally {
      setBusy("");
    }
  }

  async function remove() {
    if (!b.id || !window.confirm(`Delete "${b.title}"? Students who bought it keep their purchase record.`)) return;
    setBusy("Deleting…");
    const res = await deleteBook(b.id);
    setBusy("");
    if (res.ok) router.replace("/admin/books");
    else setMsg({ ok: false, text: res.error ?? "Could not delete." });
  }

  const fileRow = (
    label: string,
    hint: string,
    accept: string,
    current: string | null,
    chosen: File | null,
    onPick: (f: File | null) => void,
    link?: string,
  ) => (
    <div className="rounded-xl border border-line bg-white/[0.02] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold">{label}</p>
        <span className={`text-xs font-semibold ${current ? "text-green-300" : "text-faint"}`}>
          {current ? "✓ Uploaded" : "Not uploaded"}
          {current && link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="ml-2 text-brand underline">
              view
            </a>
          )}
        </span>
      </div>
      <p className="mt-1 text-xs text-faint">{hint}</p>
      <input
        type="file"
        accept={accept}
        onChange={(e) => onPick(e.target.files?.[0] ?? null)}
        className="mt-3 block w-full text-sm text-muted file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-sm file:font-semibold file:text-ink"
      />
      {chosen && <p className="mt-2 text-xs text-brand">Selected: {chosen.name} (uploads when you tap Save)</p>}
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold">{b.id ? `Edit: ${initial.title}` : "Add a new book"}</h2>
        <button type="button" onClick={() => router.push("/admin/books")} className="text-sm text-muted hover:text-text">
          ← All books
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Type">
          <select
            className={input}
            value={isNcert ? "ncert" : b.kind}
            onChange={(e) => {
              if (e.target.value === "ncert") {
                setB((x) => ({
                  ...x,
                  kind: "notes",
                  klass: "class-12",
                  streams: x.streams.length ? x.streams : ["pcb", "pcm"],
                  slug: slugTouched ? x.slug : slugify(`ncert decoded ${x.subject}`) || "ncert-decoded-",
                  title: x.title || `NCERT Decoded ${x.subject}`.trim(),
                  price: x.price === 99 ? 129 : x.price,
                  mrp: x.mrp === 99 || x.mrp === x.price ? (x.price === 99 ? 129 : x.mrp) : x.mrp,
                }));
                return;
              }
              const kind = e.target.value as BookInput["kind"];
              setB((x) => ({ ...x, kind, slug: slugTouched ? x.slug : slugify(`${x.klass} ${x.subject} ${kind === "sample-paper" ? "sample papers" : ""}`) }));
            }}
          >
            <option value="ncert">NCERT Decoded (Class 12)</option>
            <option value="notes">Notes (e-book)</option>
            <option value="sample-paper">Sample papers</option>
          </select>
        </Field>
        <Field label="Class">
          <select
            className={input}
            value={b.klass}
            onChange={(e) => {
              const klass = e.target.value as BookInput["klass"];
              set("klass", klass);
              autoSlug({ klass });
            }}
          >
            <option value="class-10">Class 10</option>
            <option value="class-12">Class 12</option>
          </select>
        </Field>
        <Field label="Subject">
          <input
            className={input}
            value={b.subject}
            placeholder="e.g. Mathematics"
            onChange={(e) => {
              set("subject", e.target.value);
              autoSlug({ subject: e.target.value });
            }}
            required
          />
        </Field>
        <Field label="Title shown on website">
          <input className={input} value={b.title} placeholder="e.g. Score Mantra Mathematics" onChange={(e) => set("title", e.target.value)} required />
        </Field>

        {b.klass === "class-12" && (
          <Field label="Streams" hint="PCB / PCM = Science. Tick Commerce or Arts to show it there (that stream goes live when its first book is published)">
            <div className="flex flex-wrap gap-4 pt-2">
              {(["pcb", "pcm", "commerce", "arts"] as const).map((s) => (
                <label key={s} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    className="h-5 w-5 accent-[#FAC10E]"
                    checked={b.streams.includes(s)}
                    onChange={(e) => set("streams", e.target.checked ? [...b.streams, s] : b.streams.filter((x) => x !== s))}
                  />
                  {s === "pcb" || s === "pcm" ? s.toUpperCase() : s[0].toUpperCase() + s.slice(1)}
                </label>
              ))}
            </div>
          </Field>
        )}

        <Field label="Price (₹)" hint="whole rupees">
          <input className={input} type="number" min={0} step={1} inputMode="numeric" value={b.price} onChange={(e) => set("price", Math.round(Number(e.target.value)))} required />
        </Field>
        <Field label="Original price (₹)" hint="optional — shown crossed out if higher">
          <input className={input} type="number" min={0} step={1} inputMode="numeric" value={b.mrp} onChange={(e) => set("mrp", Math.round(Number(e.target.value)))} />
        </Field>
        <Field label="Card colour">
          <select className={input} value={b.tone} onChange={(e) => set("tone", e.target.value)}>
            {["blue", "purple", "orange", "green", "yellow", "pink"].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Order on page" hint="smaller number shows first">
          <input className={input} type="number" value={b.sort} onChange={(e) => set("sort", Number(e.target.value))} />
        </Field>
        <Field label="Web address (slug)" hint="auto-filled">
          <input
            className={input}
            value={b.slug}
            onChange={(e) => {
              setSlugTouched(true);
              set("slug", slugify(e.target.value));
            }}
            required
          />
        </Field>
      </div>

      <Field label="Description">
        <textarea
          className={`${input} h-28 py-3`}
          value={b.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Short description shown on the book page"
        />
      </Field>
      <Field label="Chapters" hint="one chapter per line">
        <textarea
          className={`${input} h-40 py-3`}
          value={b.chapters.join("\n")}
          onChange={(e) => set("chapters", e.target.value.split("\n"))}
          placeholder={"Real Numbers\nPolynomials\nPair of Linear Equations…"}
        />
      </Field>

      <div className="grid gap-4 lg:grid-cols-2">
        {fileRow("Cover image", "JPG / PNG / WEBP, portrait", "image/*", b.cover_path, cover, setCover, coverUrl)}
        {fileRow("Full book PDF", "PRIVATE. Only buyers can read it. Max 50 MB.", "application/pdf", b.pdf_path, pdf, setPdf)}
      </div>

      <label className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] p-4">
        <input type="checkbox" className="h-5 w-5 accent-[#FAC10E]" checked={b.published} onChange={(e) => set("published", e.target.checked)} />
        <span>
          <span className="font-semibold">Show on website</span>
          <span className="block text-xs text-faint">Untick to hide this book while you prepare it.</span>
        </span>
      </label>

      {msg && (
        <p className={`rounded-xl border px-4 py-3 text-sm ${msg.ok ? "border-green-500/30 bg-green-500/10 text-green-200" : "border-red-500/30 bg-red-500/10 text-red-200"}`}>
          {msg.text}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={Boolean(busy)} className="h-12 cursor-pointer rounded-xl bg-brand px-8 font-bold text-ink hover:bg-brand-strong disabled:cursor-wait disabled:opacity-70">
          {busy || "Save book"}
        </button>
        {b.id && (
          <button type="button" onClick={remove} disabled={Boolean(busy)} className="h-12 cursor-pointer rounded-xl border border-red-500/40 px-6 font-semibold text-red-300 hover:bg-red-500/10">
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
