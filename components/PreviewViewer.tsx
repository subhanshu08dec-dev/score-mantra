"use client";

import { useCallback } from "react";
import { PdfViewer } from "./PdfViewer";

/** Free preview pages (separate preview file, public). */
export function PreviewViewer({ url }: { url: string }) {
  const load = useCallback(async () => {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("Preview is not available right now.");
    return res.arrayBuffer();
  }, [url]);
  return <PdfViewer load={load} maxHeight="75vh" />;
}
