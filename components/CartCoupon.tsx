"use client";

import { useEffect, useState } from "react";
import { CART_COUPON } from "@/lib/coupon";

const START = "sm-coupon-start";
export const APPLIED = "sm-coupon-applied";

/** "Special offer for you" card with a 2-minute countdown and an Apply button. */
export function CartCoupon({ applied, onApply, onExpire, off }: { applied: boolean; onApply: () => void; onExpire: () => void; off: number }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    let start = Date.now();
    try {
      const saved = Number(sessionStorage.getItem(START));
      if (saved) start = saved;
      else sessionStorage.setItem(START, String(start));
    } catch {}
    const tick = () => setLeft(Math.max(0, CART_COUPON.seconds - Math.floor((Date.now() - start) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // when the time is up the coupon is taken off again (applied or not)
  useEffect(() => {
    if (left === 0 && applied) onExpire();
  }, [left, applied, onExpire]);

  if (left === null || left <= 0) return null;

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  if (applied) {
    return (
      <div className="pop-in flex items-center justify-between gap-3 rounded-card border border-green-500/40 bg-green-500/10 p-4">
        <p className="text-sm font-semibold text-green-300">
          🎉 Coupon <b>{CART_COUPON.code}</b> applied — you saved ₹{off}!
          <span className="mt-0.5 block text-xs font-normal text-muted">Complete your payment before the timer ends.</span>
        </p>
        <div className="shrink-0 rounded-xl bg-ink/80 px-3 py-2 text-center text-white">
          <p className="text-[10px] font-semibold uppercase tracking-wider opacity-70">Ends in</p>
          <p className="font-mono text-lg font-extrabold tabular-nums">
            {mm}:{ss}
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="pop-in relative overflow-hidden rounded-card border-2 border-dashed border-brand/70 bg-brand/[0.08] p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">🎁 Special offer for you</p>
          <p className="mt-1 text-lg font-extrabold leading-snug">
            Extra <span className="text-brand">₹{off} OFF</span> on this order
          </p>
          <p className="mt-0.5 text-xs text-muted">
            Code <b className="text-text">{CART_COUPON.code}</b> · only for the next few minutes
          </p>
        </div>
        <div className="shrink-0 rounded-xl bg-ink/80 px-3 py-2 text-center text-white">
          <p className="text-[10px] font-semibold uppercase tracking-wider opacity-70">Ends in</p>
          <p className="font-mono text-lg font-extrabold tabular-nums">
            {mm}:{ss}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onApply}
        className="mt-4 h-11 w-full cursor-pointer rounded-xl bg-brand font-extrabold text-ink transition hover:bg-brand-strong active:scale-[0.98]"
      >
        Apply coupon & save ₹{off}
      </button>
    </div>
  );
}
