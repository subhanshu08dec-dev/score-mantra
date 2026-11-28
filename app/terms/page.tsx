import type { Metadata } from "next";
import Link from "next/link";
import { Clause, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using Score Mantra by Disaster Classes and its e-books.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={
        <p>
          These terms apply to your use of score-mantra.vercel.app (the &quot;Website&quot;) and the e-books, notes and
          sample papers (&quot;Content&quot;) offered by Score Mantra by Disaster Classes (&quot;we&quot;,
          &quot;us&quot;). By creating an account or using the Website, you agree to these terms.
        </p>
      }
    >
      <Clause n={1} title="Your account">
        <ul>
          <li>You can sign up with email and password or with Google. Please give correct details.</li>
          <li>Keep your login private. You are responsible for activity on your account.</li>
          <li>One account is for one student. Sharing an account with others is not allowed.</li>
          <li>If you are under 18, use the Website with a parent or guardian&apos;s consent.</li>
        </ul>
      </Clause>

      <Clause n={2} title="Buying content">
        <ul>
          <li>Prices are shown in Indian Rupees (₹) on each product and may change from time to time.</li>
          <li>
            Combo offers apply only to the books listed in the offer. The final price is confirmed on our server at
            checkout.
          </li>
          <li>Payments are processed securely by our payment gateway partner.</li>
          <li>
            Your purchase is unlocked in <strong className="text-text">My Purchases</strong> once the payment is
            confirmed. Books are not sent by email.
          </li>
        </ul>
      </Clause>

      <Clause n={3} title="Your licence to use the content">
        <p>
          When you buy a book, you get a personal, non-transferable licence to read it in the Website&apos;s secure
          reader for your own study. All Content remains the property of Score Mantra / Disaster Classes.
        </p>
        <p>You must not:</p>
        <ul>
          <li>copy, download, record, screenshot for sharing, print, resell or redistribute the Content;</li>
          <li>share your account or upload the Content to any website, app, group or channel;</li>
          <li>try to bypass the reader&apos;s protection or watermark.</li>
        </ul>
        <p>
          Pages may show your name or email as a watermark. If we find misuse, we may suspend or close the account
          without a refund and take legal action where needed.
        </p>
      </Clause>

      <Clause n={4} title="Refunds">
        <p>
          Because books are digital and unlocked instantly, purchases are generally not refundable once access is
          given. If your payment was deducted but the book was not unlocked, or you were charged twice, contact us and
          we will fix it or refund the extra amount. See our{" "}
          <Link href="/refund-policy" className="text-brand hover:underline">
            Refund Policy
          </Link>{" "}
          for details.
        </p>
      </Clause>

      <Clause n={5} title="Free previews and sample content">
        <p>
          Free preview pages are provided so you can judge the content before buying. Previews are also protected by
          these terms.
        </p>
      </Clause>

      <Clause n={6} title="Accuracy and results">
        <p>
          Our Content is prepared carefully and based on the NCERT syllabus, but we cannot guarantee it is free of
          errors or that it will lead to any particular marks or result. Always follow your school and the official
          board syllabus.
        </p>
      </Clause>

      <Clause n={7} title="Website availability">
        <p>
          We try to keep the Website running smoothly, but it may sometimes be unavailable for maintenance or reasons
          beyond our control. We are not responsible for losses caused by such interruptions, to the extent allowed by
          law.
        </p>
      </Clause>

      <Clause n={8} title="Changes and governing law">
        <p>
          We may update these terms. The latest version will always be on this page. These terms are governed by the
          laws of India.
        </p>
      </Clause>
    </LegalPage>
  );
}
