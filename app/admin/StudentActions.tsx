"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { clearStudentOrders, deleteStudentAccount } from "./actions";

export function StudentActions({ userId, label, isAdmin }: { userId: string; label: string; isAdmin: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function run(kind: "clear" | "delete") {
    const text =
      kind === "clear"
        ? `Remove ALL orders and purchased books of ${label}? Their account stays. Sales totals will go down.`
        : `Delete ${label} completely (account, orders and books)? This cannot be undone.`;
    if (!window.confirm(text)) return;
    setBusy(true);
    setErr("");
    const res = kind === "clear" ? await clearStudentOrders(userId) : await deleteStudentAccount(userId);
    setBusy(false);
    if (!res.ok) return setErr(res.error ?? "Failed");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => run("clear")}
          className="rounded-lg border border-line px-3 py-2 text-xs font-semibold hover:bg-white/[0.06] disabled:opacity-50"
        >
          Clear orders
        </button>
        {!isAdmin && (
          <button
            type="button"
            disabled={busy}
            onClick={() => run("delete")}
            className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/20 disabled:opacity-50"
          >
            Delete student
          </button>
        )}
      </div>
      {err && <p className="text-xs text-red-300">{err}</p>}
    </div>
  );
}
