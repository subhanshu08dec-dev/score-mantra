"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { deleteCombo, saveCombo, type ComboInput } from "./actions";

type BookOpt = { slug: string; title: string; klass: string; price: number };
const input =
  "h-11 w-full rounded-xl border border-line bg-white/[0.03] px-3.5 text-base text-text focus:border-brand/60 focus:outline-none";

export function ComboForm({ initial, books }: { initial: ComboInput; books: BookOpt[] }) {
  const router = useRouter();
  const [c, setC] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const options = books.filter((b) => b.klass === c.klass);
  const full = c.book_slugs.reduce((s, slug) => s + (books.find((b) => b.slug === slug)?.price ?? 0), 0);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const slug = c.slug || `${c.klass}-combo-${c.book_slugs.length}`;
    const res = await saveCombo({ ...c, slug });
    setBusy(false);
    setMsg(res.ok ? { ok: true, text: "Saved!" } : { ok: false, text: res.error ?? "Could not save." });
    if (res.ok) router.refresh();
  }

  async function remove() {
    if (!c.id || !window.confirm(`Delete combo "${c.title}"?`)) return;
    const res = await deleteCombo(c.id);
    if (res.ok) router.refresh();
    else setMsg({ ok: false, text: res.error ?? "Could not delete." });
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-card border border-line bg-white/[0.02] p-4 sm:p-6">
      <p className="text-sm font-bold text-brand">{c.id ? "Edit combo" : "+ New combo"}</p>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block sm:col-span-2">
          <span className="text-sm font-semibold">Combo name</span>
          <input className={`${input} mt-1.5`} value={c.title} onChange={(e) => setC({ ...c, title: e.target.value })} placeholder="Class 10 Combo: Maths + Science + SST" required />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Class</span>
          <select className={`${input} mt-1.5`} value={c.klass} onChange={(e) => setC({ ...c, klass: e.target.value, book_slugs: [] })}>
            <option value="class-10">Class 10</option>
            <option value="class-12">Class 12</option>
          </select>
        </label>
      </div>
      <div>
        <span className="text-sm font-semibold">
          Books in this combo{" "}
          <span className="rounded-md bg-brand/15 px-2 py-0.5 text-xs font-bold text-brand">
            Showing {c.klass === "class-12" ? "Class 12" : "Class 10"} books only
          </span>
        </span>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {options.length === 0 && <p className="text-sm text-faint">Add books for this class first.</p>}
          {options.map((b) => (
            <label key={b.slug} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2 text-sm">
              <input
                type="checkbox"
                className="h-5 w-5 accent-[#FAC10E]"
                checked={c.book_slugs.includes(b.slug)}
                onChange={(e) =>
                  setC({
                    ...c,
                    book_slugs: e.target.checked ? [...c.book_slugs, b.slug] : c.book_slugs.filter((x) => x !== b.slug),
                  })
                }
              />
              <span>
                {b.title}
                <span className="ml-2 rounded bg-white/10 px-1.5 py-0.5 text-[11px] font-semibold text-muted">
                  {b.klass === "class-12" ? "Class 12" : "Class 10"}
                </span>
              </span>
              <span className="ml-auto text-faint">₹{b.price}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="text-sm font-semibold">Combo price (₹)</span>
          <input className={`${input} mt-1.5`} type="number" min={0} value={c.price} onChange={(e) => setC({ ...c, price: Math.round(Number(e.target.value)) })} />
          {full > 0 && <span className="mt-1 block text-xs text-faint">Separately: ₹{full} · Saves ₹{Math.max(0, full - c.price)}</span>}
        </label>
        <label className="flex items-center gap-3 pt-6 text-sm">
          <input type="checkbox" className="h-5 w-5 accent-[#FAC10E]" checked={c.published} onChange={(e) => setC({ ...c, published: e.target.checked })} />
          Show on website
        </label>
      </div>
      {msg && <p className={`text-sm ${msg.ok ? "text-green-300" : "text-red-300"}`}>{msg.text}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={busy} className="h-11 cursor-pointer rounded-xl bg-brand px-6 font-bold text-ink hover:bg-brand-strong disabled:opacity-70">
          {busy ? "Saving…" : "Save combo"}
        </button>
        {c.id && (
          <button type="button" onClick={remove} className="h-11 cursor-pointer rounded-xl border border-red-500/40 px-5 text-sm font-semibold text-red-300 hover:bg-red-500/10">
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
