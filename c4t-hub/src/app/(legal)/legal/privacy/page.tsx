import { SiteShell } from "@/components/layout/SiteShell";
import { LegalLayout } from "@/components/layout/LegalLayout";

export const metadata = { title: "Privacy Policy · C4T Hub" };

export default function PrivacyPage() {
  return (
    <SiteShell>
      <LegalLayout title="Privacy Policy">
        <p>
          C4T Hub respects your privacy. This page explains what we
          collect, why we collect it, and how we keep your data safe,
          consistent with the Personal Data (Privacy) Ordinance (HK Cap.
          486).
        </p>

        <h2>1. What we collect</h2>
        <p>
          Name, email address, order history, and limited device / browser
          metadata required to deliver the service. We do not sell your
          data to third parties.
        </p>

        <h2>2. Payments</h2>
        <p>
          Card payments are processed by our payment provider. C4T Hub
          does not store full card numbers or CVV codes. Our provider is
          PCI-DSS compliant.
        </p>

        <h2>3. Email</h2>
        <p>
          We send transactional email (order confirmations, delivery,
          receipts) via our email provider. Marketing emails are opt-in
          only and you may unsubscribe at any time.
        </p>

        <h2>4. Cookies &amp; local storage</h2>
        <p>
          We use cookies and browser localStorage to keep you signed in,
          remember your cart, and improve performance. You may clear
          these at any time from your browser settings.
        </p>

        <h2>5. Your rights</h2>
        <p>
          You may request access to, correction of, or deletion of your
          personal data by emailing{" "}
          <a href="mailto:hello@c4thub.com">hello@c4thub.com</a>.
        </p>

        <h2>6. Security</h2>
        <p>
          We use industry-standard measures including HTTPS in transit and
          encryption at rest with our infrastructure provider.
        </p>

        <p className="text-muted-foreground">Last updated: May 2026.</p>
      </LegalLayout>
    </SiteShell>
  );
}
