"use client";

import { trackPurchase } from "@/lib/trackPurchase";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "./cart";
import { Lock } from "./icons";

type RazorpayResponse = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type RazorpayInstance = { open: () => void; on: (e: string, cb: (r: { error?: { description?: string } }) => void) => void };
declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Could not load the payment window. Check your internet and try again."));
    document.body.appendChild(s);
  });
}

export function CheckoutButton({ coupon }: { coupon?: string } = {}) {
  const { items, clear } = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function pay() {
    setMsg("");
    setBusy(true);
    try {
      const res = await fetch("/api/checkout/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, coupon }),
      });
      if (res.status === 401) {
        router.push("/login?next=/cart");
        return;
      }
      const data = (await res.json()) as {
        error?: string;
        keyId?: string;
        razorpayOrderId?: string;
        amount?: number;
        name?: string;
        email?: string;
        description?: string;
      };
      if (!res.ok || !data.razorpayOrderId) throw new Error(data.error || "Could not start payment.");

      await loadRazorpay();
      if (!window.Razorpay) throw new Error("Payment window not available.");

      const rzp = new window.Razorpay({
        key: data.keyId,
        order_id: data.razorpayOrderId,
        amount: data.amount,
        currency: "INR",
        name: "Score Mantra",
        description: data.description,
        image: `${window.location.origin}/icon.png`,
        prefill: { name: data.name, email: data.email },
        theme: { color: "#FAC10E" },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (r: RazorpayResponse) => {
          setMsg("Confirming your payment…");
          const v = await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          });
          const vd = (await v.json().catch(() => ({}))) as { error?: string };
          if (v.ok) {
            // Meta Purchase event: only after the server has verified the payment
            trackPurchase(r.razorpay_payment_id, items.map((s) => ({ id: s, name: s, price: 0 })), (data.amount ?? 0) / 100);
            clear();
            router.push("/my-purchases?paid=1");
            router.refresh();
          } else {
            setMsg(vd.error || "We couldn't confirm the payment yet. Check My Purchases in a minute.");
            setBusy(false);
          }
        },
      });
      rzp.on("payment.failed", (r) => {
        setMsg(r.error?.description || "Payment failed. No money was taken. Please try again.");
        setBusy(false);
      });
      rzp.open();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={pay}
        disabled={busy || items.length === 0}
        className="mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cta font-semibold text-white transition hover:bg-cta-strong disabled:cursor-wait disabled:opacity-70"
      >
        <Lock className="h-4 w-4" />
        {busy ? "Please wait…" : "Proceed to Pay"}
      </button>
      {msg && (
        <p role="status" className="mt-3 rounded-lg border border-line bg-white/[0.03] px-3 py-2 text-sm text-muted">
          {msg}
        </p>
      )}
    </>
  );
}
