"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCart } from "./cart";

/** "Have a code?" box. Used by the Disaster Classes team to unlock the cart's books with a secret passcode. */
export function TeamCode() {
  const { items, clear } = useCart();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!code.trim() || busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/checkout/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, code }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 401) {
        router.push("/login?next=/cart");
        return;
      }
      if (!res.ok) throw new Error(data.error || "That code isn't valid.");
      clear();
      router.push("/my-purchases?paid=1");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <div className="mt-4 text-sm">
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className="cursor-pointer text-muted underline underline-offset-4 hover:text-text">
          Have a code?
        </button>
      ) : (
        <form onSubmit={submit} className="flex gap-2">
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter code"
            autoComplete="off"
            className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-white/[0.03] px-3 text-text placeholder:text-faint focus:border-brand/60 focus:outline-none"
          />
          <button type="submit" disabled={busy} className="h-10 cursor-pointer rounded-xl border border-line px-4 font-semibold hover:bg-white/10 disabled:opacity-70">
            {busy ? "…" : "Apply"}
          </button>
        </form>
      )}
      {msg && <p className="mt-1.5 text-xs text-red-300">{msg}</p>}
    </div>
  );
}
