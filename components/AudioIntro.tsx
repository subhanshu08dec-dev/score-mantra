"use client";

// "Suno — Score Mantra kya hai?" — a speaker button with a hand-drawn arrow pointing to it.
import { Caveat } from "next/font/google";
import { useEffect, useRef, useState } from "react";

const hand = Caveat({ subsets: ["latin"], weight: ["700"], display: "swap" });
const SRC = "/audio/score-mantra-intro.mp3";
const R = 26;
const C = 2 * Math.PI * R;

export function AudioIntro() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [heard, setHeard] = useState(false);

  useEffect(() => () => audio.current?.pause(), []);

  function toggle() {
    if (!audio.current) {
      const a = new Audio(SRC);
      a.preload = "auto";
      a.addEventListener("timeupdate", () => setProgress(a.duration ? a.currentTime / a.duration : 0));
      a.addEventListener("ended", () => {
        setPlaying(false);
        setProgress(0);
        setHeard(true);
      });
      a.addEventListener("pause", () => setPlaying(false));
      a.addEventListener("play", () => setPlaying(true));
      audio.current = a;
    }
    const a = audio.current;
    if (a.paused) a.play().catch(() => setPlaying(false));
    else a.pause();
  }

  return (
    <div className="relative mt-5 flex items-center justify-center gap-2 sm:gap-3">
      {/* Handwritten hint + curved arrow */}
      <div className="flex items-center" aria-hidden="true">
        <span className={`${hand.className} -rotate-6 text-xl leading-none text-brand sm:text-2xl`}>
          {heard ? "Phir se suno!" : "Suno, Score Mantra kya hai!"}
        </span>
        <svg viewBox="0 0 70 40" className="-ml-1 h-8 w-14 text-brand sm:h-10 sm:w-16" fill="none">
          <path
            d="M4 8 C 22 0, 44 4, 56 24"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4 5"
            className="arrow-draw"
          />
          <path d="M47 22 L57 27 L60 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Speaker button */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause Score Mantra introduction" : "Listen to Score Mantra introduction"}
        className="group relative flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-ink shadow-[0_8px_30px_-6px_rgb(250_193_14/0.7)] transition hover:scale-105 active:scale-95"
      >
        {!playing && !heard && (
          <>
            <span className="absolute inset-0 animate-ping rounded-full bg-brand/40 [animation-duration:2s]" />
            <span className="absolute -inset-2 rounded-full border border-brand/30" />
          </>
        )}
        {/* progress ring */}
        <svg className="absolute -inset-1.5 h-[calc(100%+12px)] w-[calc(100%+12px)] -rotate-90" viewBox="0 0 60 60" aria-hidden="true">
          <circle
            cx="30"
            cy="30"
            r={R}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="text-brand transition-[stroke-dashoffset] duration-200"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            opacity={playing || progress > 0 ? 1 : 0}
          />
        </svg>

        {playing ? (
          <span className="relative flex h-5 items-end gap-[3px]" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="eq-bar w-[3px] rounded-full bg-ink" style={{ animationDelay: `${i * 0.12}s` }} />
            ))}
          </span>
        ) : (
          <svg viewBox="0 0 24 24" className="relative h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
            <path d="M15.5 9a4 4 0 010 6" />
            <path d="M18.5 6.5a7.5 7.5 0 010 11" />
          </svg>
        )}
      </button>
    </div>
  );
}
