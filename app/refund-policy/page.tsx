import type { Metadata } from "next";
import { Clause, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund and cancellation policy for Score Mantra digital books.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      intro={
        <p>
          Score Mantra sells digital books that are unlocked in your account immediately after payment. Please use the
          free demo notes on the homepage to check the style before buying.
        </p>
      }
    >
      <Clause n={1} title="Digital purchases">
        <p>
          Once a book is unlocked in My Purchases, the purchase cannot be cancelled or refunded, except in the cases
          below.
        </p>
      </Clause>
      <Clause n={2} title="When we will help or refund">
        <ul>
          <li>Money was deducted but the book did not unlock in your account.</li>
          <li>You were charged more than once for the same order.</li>
          <li>A technical problem on our side stops you from reading a book you bought, and we cannot fix it.</li>
        </ul>
        <p>
          In these cases we will first try to unlock your book. If that is not possible, we will refund the amount to
          the original payment method.
        </p>
      </Clause>
      <Clause n={3} title="How to ask">
        <p>
          Message us on WhatsApp within 7 days of payment with your registered email, the book name and a payment
          screenshot or transaction ID.
        </p>
      </Clause>
      <Clause n={4} title="Refund timeline">
        <p>
          Approved refunds are sent back to the original payment method. Banks and payment providers usually take 5–7
          working days to show the amount in your account.
        </p>
      </Clause>
    </LegalPage>
  );
}
