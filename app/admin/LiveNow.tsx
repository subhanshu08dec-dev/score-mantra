"use client";
import { useEffect, useState } from "react";

export function LiveNow() {
  const [d, setD] = useState<{ count: number; books: { title: string; n: number }[] } | null>(null);
  useEffect(() => {
    let stop = false;
    const tick = async () => {
      try {
        const r = await fetch("/api/admin/live", { cache: "no-store" });
        if (r.ok && !stop) setD(await r.json());
      } catch {}
    };
    tick();
    const id = setInterval(tick, 15000);
    return () => {
      stop = true;
      clearInterval(id);
    };
  }, []);
  return (
    <div className="col-span-2 rounded-card border border-green-500/40 bg-green-500/[0.06] p-4 sm:col-span-3 sm:p-5 lg:col-span-5">
      <p className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-faint">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400/70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
        </span>
        Studying right now
      </p>
      <p className="mt-2 text-3xl font-extrabold">{d ? d.count : "…"}</p>
      <p className="mt-1 text-xs text-muted">Students reading a book in the last 90 seconds. You are never counted. Updates every 15 seconds.</p>
      {d && d.books.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {d.books.map((b) => (
            <li key={b.title} className="rounded-md bg-white/[0.06] px-2 py-1 text-xs text-muted">
              {b.title} · {b.n}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
