"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCart } from "./cart";

/** Coupon box. A valid team code makes the cart total ₹0 (see cart page). */
export function TeamCode({ code, onApply, onClear }: { code: string | null; onApply: (c: string) => void; onClear: () => void }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const c = value.trim();
    if (!c || busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/checkout/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ check: true, code: c, items: ["x"] }),
      });
      if (res.status === 401) {
        router.push("/login?next=/cart");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Invalid code.");
      onApply(c);
      setValue("");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
    setBusy(false);
  }

  if (code) {
    return (
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-green-500/40 bg-green-500/10 px-3 py-2.5 text-sm">
        <span className="font-semibold text-green-300">✓ Team code applied</span>
        <button type="button" onClick={onClear} className="cursor-pointer text-xs text-muted underline hover:text-text">
          Remove
        </button>
      </div>
    );
  }
  return (
    <div className="mt-4">
      <form onSubmit={submit} className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Apply coupon code"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-white/[0.03] px-3 text-sm uppercase text-text placeholder:normal-case placeholder:text-faint focus:border-brand/60 focus:outline-none"
        />
        <button type="submit" disabled={busy} className="h-11 cursor-pointer rounded-xl border border-brand/60 px-4 text-sm font-bold text-brand hover:bg-brand/10 disabled:opacity-70">
          {busy ? "…" : "Apply"}
        </button>
      </form>
      {msg && <p className="mt-1.5 text-xs text-red-300">{msg}</p>}
    </div>
  );
}

/** Replaces the Razorpay button when a team code is applied. */
export function TeamGetButton({ code }: { code: string }) {
  const { items, clear } = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function go() {
    if (busy || items.length === 0) return;
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/checkout/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, code }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Could not unlock the books.");
      clear();
      router.push("/my-purchases?paid=1");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={go}
        disabled={busy || items.length === 0}
        className="mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand font-bold text-ink transition hover:bg-brand-strong disabled:cursor-wait disabled:opacity-70"
      >
        {busy ? "Unlocking…" : "Get these books"}
      </button>
      {msg && <p className="mt-3 text-center text-sm text-red-300">{msg}</p>}
    </>
  );
}
