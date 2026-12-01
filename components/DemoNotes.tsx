"use client";

// Homepage: free demo notes — read inside the page or download.
import { useState } from "react";
import { Download, Eye } from "./icons";
import { PreviewViewer } from "./PreviewViewer";
import { Book3D, SlashAccent } from "./ui";

const DEMO_URL = "/demo/score-mantra-demo-notes.pdf";

export function DemoNotes() {
  const [open, setOpen] = useState(false);

  return (
    <section id="free-demo" className="scroll-mt-32 pb-16 pt-32 sm:pb-24 sm:pt-48">
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* mascot leaning on the top edge of the tile */}
        <img
          src="/mascot/boy.webp"
          alt=""
          aria-hidden="true"
          width={440}
          height={389}
          loading="lazy"
          className="pointer-events-none absolute left-6 top-0 z-10 w-[150px] -translate-y-[88.5%] select-none sm:left-12 sm:w-[220px]"
        />
        <div className="reveal relative overflow-hidden rounded-3xl border border-green-500/25 bg-gradient-to-br from-[#0b2c1a] via-[#0a160f] to-[#0a0a0b] p-6 sm:p-10">
          <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
            <div className="flex justify-center">
              <Book3D
                src="/covers/science.webp"
                alt="Score Mantra Science demo notes"
                angle={-20}
                className="[--t:18px] [--w:140px] sm:[--t:22px] sm:[--w:170px]"
              />
            </div>
            <div>
              <SlashAccent />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-green-300">100% free · no login</p>
              <h2 className="mt-2 text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl">
                Try our <span className="text-shine" data-text="Free Demo Notes">Free Demo Notes</span>
              </h2>
              <p className="mt-3 max-w-xl text-muted">
                See exactly how Score Mantra notes look: concepts, exam-oriented points and easy Hinglish revision.
                Read it here or download the PDF (11 pages, Science).
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-6 font-bold text-ink transition hover:bg-brand-strong active:scale-[0.98]"
                >
                  <Eye className="h-5 w-5" />
                  {open ? "Close Demo" : "Read Free Demo"}
                </button>
                <a
                  href={DEMO_URL}
                  download="Score-Mantra-Demo-Notes.pdf"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-6 font-semibold text-green-100 transition hover:border-green-400/60 hover:bg-green-500/15"
                >
                  <Download className="h-5 w-5" />
                  Download Free PDF
                </a>
              </div>
            </div>
          </div>

          {open && (
            <div className="mt-8">
              <PreviewViewer url={DEMO_URL} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
