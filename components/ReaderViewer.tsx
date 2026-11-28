"use client";

import { useCallback } from "react";
import { PdfViewer } from "./PdfViewer";

/** Full book for a student who bought it. Gets a short-lived link from the server each time. */
export function ReaderViewer({ slug, watermark }: { slug: string; watermark: string }) {
  const load = useCallback(async () => {
    const res = await fetch(`/api/read/${encodeURIComponent(slug)}`, {
      method: "POST",
      headers: { "x-score-mantra-reader": "1" },
      cache: "no-store",
    });
    const body = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
    if (!res.ok || !body.url) throw new Error(body.error || "Could not open the book. Please try again.");
    const file = await fetch(body.url, { cache: "no-store" });
    if (!file.ok) throw new Error("Could not open the book. Please refresh and try again.");
    return file.arrayBuffer();
  }, [slug]);
  return <PdfViewer load={load} watermark={watermark} />;
}
