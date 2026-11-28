import type { Metadata } from "next";
import { Clause, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Score Mantra by Disaster Classes collects, uses and protects your information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what information Score Mantra by Disaster Classes (&quot;Score Mantra&quot;, &quot;we&quot;,
          &quot;us&quot;) collects when you use score-mantra.vercel.app (the &quot;Website&quot;), why we collect it and how
          we protect it. By using the Website you agree to this policy.
        </p>
      }
    >
      <Clause n={1} title="Information we collect">
        <ul>
          <li>
            <strong className="text-text">Account details:</strong> your name and email address when you sign up with
            email and password.
          </li>
          <li>
            <strong className="text-text">Google sign-in:</strong> if you choose &quot;Continue with Google&quot;, Google
            shares your name, email address and profile picture with us. We do not receive your Google password and we
            do not access your Gmail, Drive, contacts or any other Google data.
          </li>
          <li>
            <strong className="text-text">Purchase details:</strong> the books you buy, order amount, date and payment
            status. Payments are handled by our payment gateway partner; we never see or store your full card, UPI PIN
            or net-banking password.
          </li>
          <li>
            <strong className="text-text">Technical data:</strong> basic information such as browser type, device type
            and pages visited, collected by our hosting provider for security and performance.
          </li>
        </ul>
      </Clause>

      <Clause n={2} title="How we use your information">
        <ul>
          <li>To create and manage your account and keep you logged in.</li>
          <li>To give you access to the books you have purchased in My Purchases.</li>
          <li>
            To protect our books from unauthorised sharing. For example, the secure reader may show your name or email
            as a watermark on the pages you read.
          </li>
          <li>To process payments, prevent fraud and keep records required by law.</li>
          <li>To reply when you contact us for support.</li>
        </ul>
        <p>We do not sell, rent or trade your personal information to anyone.</p>
      </Clause>

      <Clause n={3} title="Cookies and local storage">
        <p>
          We use essential cookies to keep you securely logged in. Your shopping cart is saved in your own browser
          (local storage) so it is not lost when you refresh the page. We do not use advertising cookies.
        </p>
      </Clause>

      <Clause n={4} title="Who we share information with">
        <p>We share information only with service providers that help us run the Website, and only as needed:</p>
        <ul>
          <li>Supabase: secure database, login and file storage.</li>
          <li>Vercel: website hosting.</li>
          <li>Google: only if you choose Google sign-in.</li>
          <li>Our payment gateway partner: to process your payments.</li>
        </ul>
        <p>We may also disclose information if required by law or to protect our rights and users.</p>
      </Clause>

      <Clause n={5} title="Data security and storage">
        <p>
          Your data is stored with our service providers using industry-standard security, including encrypted
          connections (HTTPS). Purchased books are kept in private storage and can only be opened by the account that
          bought them. No method of storage or transmission is 100% secure, but we work hard to protect your data.
        </p>
      </Clause>

      <Clause n={6} title="How long we keep your data">
        <p>
          We keep your account and purchase information while your account is active, so you can keep reading your
          books. If you ask us to delete your account, we will delete your personal information, except records we
          must keep for legal, tax or accounting purposes.
        </p>
      </Clause>

      <Clause n={7} title="Your rights">
        <p>
          You can ask us to access, correct or delete your personal information, or withdraw your consent, by
          contacting us on WhatsApp or Telegram. Deleting your account will remove your access to purchased books.
        </p>
      </Clause>

      <Clause n={8} title="Students under 18">
        <p>
          Many of our users are school students. If you are under 18, please use the Website with the knowledge and
          consent of a parent or guardian, who should also make any purchase decisions.
        </p>
      </Clause>

      <Clause n={9} title="Changes to this policy">
        <p>
          We may update this policy from time to time. The latest version will always be on this page with the
          &quot;Last updated&quot; date.
        </p>
      </Clause>
    </LegalPage>
  );
}
