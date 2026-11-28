"use client";

// In-page PDF viewer. Pages are drawn onto canvases (no download button, no
// browser PDF toolbar). Optional watermark is painted onto every page.
import { useCallback, useEffect, useRef, useState } from "react";

const PDFJS_VERSION = "4.10.38";
const PDFJS_URL = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/build/pdf.min.mjs`;
const WORKER_URL = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/build/pdf.worker.min.mjs`;

/* Minimal types for the parts of pdf.js we use */
type Viewport = { width: number; height: number };
type PdfPage = {
  getViewport: (o: { scale: number }) => Viewport;
  render: (o: { canvasContext: CanvasRenderingContext2D; viewport: Viewport }) => { promise: Promise<void> };
};
type PdfDoc = { numPages: number; getPage: (n: number) => Promise<PdfPage>; destroy: () => void };
type PdfJs = { getDocument: (o: { data: ArrayBuffer }) => { promise: Promise<PdfDoc> } };

declare global {
  interface Window {
    __pdfjs?: PdfJs;
    __pdfjsLoading?: Promise<PdfJs>;
  }
}

function loadPdfJs(): Promise<PdfJs> {
  if (window.__pdfjs) return Promise.resolve(window.__pdfjs);
  if (window.__pdfjsLoading) return window.__pdfjsLoading;
  window.__pdfjsLoading = new Promise<PdfJs>((resolve, reject) => {
    const onReady = () => (window.__pdfjs ? resolve(window.__pdfjs) : reject(new Error("pdf.js failed")));
    window.addEventListener("pdfjs-ready", onReady, { once: true });
    const s = document.createElement("script");
    s.type = "module";
    s.textContent = `import * as p from "${PDFJS_URL}"; p.GlobalWorkerOptions.workerSrc = "${WORKER_URL}"; window.__pdfjs = p; window.dispatchEvent(new Event("pdfjs-ready"));`;
    document.head.appendChild(s);
    setTimeout(() => {
      if (!window.__pdfjs) {
        window.__pdfjsLoading = undefined;
        reject(new Error("Reader took too long to load"));
      }
    }, 25000);
  });
  return window.__pdfjsLoading;
}

function paintWatermark(ctx: CanvasRenderingContext2D, w: number, h: number, text: string) {
  ctx.save();
  const size = Math.max(14, Math.round(w / 28));
  ctx.font = `600 ${size}px sans-serif`;
  ctx.fillStyle = "rgba(110, 110, 110, 0.16)";
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-Math.PI / 6);
  const stepY = size * 7;
  const stepX = ctx.measureText(text).width + size * 4;
  for (let y = -h; y < h; y += stepY) {
    for (let x = -w * 1.2; x < w * 1.2; x += stepX) ctx.fillText(text, x, y);
  }
  ctx.restore();
  // footer line
  ctx.save();
  ctx.font = `500 ${Math.max(10, Math.round(w / 70))}px sans-serif`;
  ctx.fillStyle = "rgba(80, 80, 80, 0.55)";
  ctx.textAlign = "center";
  ctx.fillText(`Licensed to ${text} · Sharing is not allowed`, w / 2, h - Math.max(10, w / 80));
  ctx.restore();
}

function PageCanvas({
  doc,
  num,
  width,
  ratio,
  watermark,
}: {
  doc: PdfDoc;
  num: number;
  width: number;
  ratio: number;
  watermark?: string;
}) {
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(num <= 2);

  useEffect(() => {
    const el = holder.current;
    if (!el || visible) return;
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setVisible(true), {
      rootMargin: "800px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!visible || !canvas.current || width <= 0) return;
    let cancelled = false;
    (async () => {
      const page = await doc.getPage(num);
      const base = page.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: (width / base.width) * dpr });
      const c = canvas.current;
      if (!c || cancelled) return;
      c.width = Math.floor(viewport.width);
      c.height = Math.floor(viewport.height);
      const ctx = c.getContext("2d");
      if (!ctx) return;
      await page.render({ canvasContext: ctx, viewport }).promise;
      if (watermark && !cancelled) paintWatermark(ctx, c.width, c.height, watermark);
    })().catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [doc, num, width, visible, watermark]);

  return (
    <div ref={holder} className="relative mx-auto bg-white shadow-lg shadow-black/40" style={{ width, height: width * ratio }}>
      <canvas ref={canvas} className="block h-full w-full" />
      <span className="absolute bottom-1 right-2 rounded bg-black/50 px-1.5 text-[10px] text-white/80">{num}</span>
    </div>
  );
}

export function PdfViewer({
  load,
  watermark,
  maxHeight,
}: {
  /** Returns the PDF bytes */
  load: () => Promise<ArrayBuffer>;
  watermark?: string;
  maxHeight?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<PdfDoc | null>(null);
  const [ratio, setRatio] = useState(1.414);
  const [error, setError] = useState("");
  const [boxWidth, setBoxWidth] = useState(0);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    let alive = true;
    let opened: PdfDoc | null = null;
    (async () => {
      const [pdfjs, data] = await Promise.all([loadPdfJs(), load()]);
      const d = await pdfjs.getDocument({ data }).promise;
      opened = d;
      const first = await d.getPage(1);
      const v = first.getViewport({ scale: 1 });
      if (!alive) return d.destroy();
      setRatio(v.height / v.width);
      setDoc(d);
    })().catch((e: unknown) => alive && setError(e instanceof Error ? e.message : "Could not open the book"));
    return () => {
      alive = false;
      opened?.destroy();
    };
  }, [load]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxWidth(el.clientWidth));
    ro.observe(el);
    setBoxWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const block = useCallback((e: React.SyntheticEvent) => e.preventDefault(), []);
  const pageWidth = Math.max(0, Math.min(boxWidth - 16, 900) * zoom);

  return (
    <div className="reader-protect select-none" onContextMenu={block} onDragStart={block} onCopy={block}>
      <div className="mb-3 flex items-center justify-between gap-3 text-sm">
        <span className="text-muted">{doc ? `${doc.numPages} pages` : error ? "" : "Opening…"}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.2).toFixed(1)))}
            className="h-9 w-9 cursor-pointer rounded-lg border border-line bg-white/[0.04] font-bold hover:bg-white/[0.08]"
            aria-label="Zoom out"
          >
            −
          </button>
          <span className="w-12 text-center text-xs text-muted">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.2).toFixed(1)))}
            className="h-9 w-9 cursor-pointer rounded-lg border border-line bg-white/[0.04] font-bold hover:bg-white/[0.08]"
            aria-label="Zoom in"
          >
            +
          </button>
        </div>
      </div>

      <div
        ref={box}
        className="overflow-auto rounded-2xl border border-line bg-[#1b1b1f] py-4"
        style={maxHeight ? { maxHeight } : undefined}
      >
        {error ? (
          <p className="px-6 py-16 text-center text-muted">{error}</p>
        ) : !doc ? (
          <div className="flex flex-col items-center gap-3 py-20 text-muted">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-brand" />
            Loading pages…
          </div>
        ) : (
          <div className="flex flex-col gap-4 px-2" style={{ width: zoom > 1 ? pageWidth + 16 : undefined }}>
            {Array.from({ length: doc.numPages }, (_, i) => (
              <PageCanvas key={i} doc={doc} num={i + 1} width={pageWidth} ratio={ratio} watermark={watermark} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
