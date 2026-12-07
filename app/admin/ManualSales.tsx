"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ManualSale } from "@/lib/manualSales";
import { addManualSale, removeManualSale } from "./actions";

export function ManualSales({ list }: { list: ManualSale[] }) {
  const router = useRouter();
  const today = new Date().toISOString().slice(0, 10);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(today);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const res = await addManualSale({ amount: Number(amount), note, date });
    setBusy(false);
    if (!res.ok) return setErr(res.error ?? "Failed");
    setAmount("");
    setNote("");
    router.refresh();
  }
  async function remove(id: string) {
    if (!window.confirm("Remove this amount from Total sales?")) return;
    setBusy(true);
    await removeManualSale(id);
    setBusy(false);
    router.refresh();
  }

  const input = "h-11 w-full rounded-lg border border-line bg-white/[0.04] px-3 text-sm outline-none focus:border-brand";
  return (
    <details className="rounded-card border border-line bg-white/[0.02] p-4 sm:p-5">
      <summary className="cursor-pointer select-none text-sm font-bold">
        ＋ Add amount to Total sales{list.length > 0 && <span className="ml-2 text-xs font-normal text-muted">({list.length} added by you)</span>}
      </summary>
      <form onSubmit={add} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1.5fr_1fr_auto]">
        <input className={input} type="number" inputMode="numeric" min={1} placeholder="Amount ₹" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        <input className={input} type="text" maxLength={100} placeholder="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
        <input className={input} type="date" value={date} max={today} onChange={(e) => setDate(e.target.value)} required />
        <button disabled={busy} className="h-11 rounded-lg bg-brand px-5 text-sm font-bold text-black disabled:opacity-60">
          Add
        </button>
      </form>
      {err && <p className="mt-2 text-sm text-red-300">{err}</p>}
      {list.length > 0 && (
        <ul className="mt-4 divide-y divide-line text-sm">
          {[...list].reverse().map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-3 py-2">
              <span className="min-w-0">
                <span className="font-semibold">₹{s.amount.toLocaleString("en-IN")}</span>
                <span className="ml-2 text-xs text-muted">
                  {new Date(s.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                  {s.note ? ` · ${s.note}` : ""}
                </span>
              </span>
              <button type="button" disabled={busy} onClick={() => remove(s.id)} className="shrink-0 text-xs font-semibold text-red-300 hover:underline">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}
