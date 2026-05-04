import { SiteShell } from "@/components/layout/SiteShell";
import { LegalLayout } from "@/components/layout/LegalLayout";

export const metadata = { title: "Terms of Service · C4T Hub" };

export default function TermsPage() {
  return (
    <SiteShell>
      <LegalLayout title="Terms of Service">
        <p>
          Welcome to C4T Hub (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
          &ldquo;our&rdquo;). By accessing or using our site, you agree to
          be bound by these Terms of Service (&ldquo;Terms&rdquo;). If you
          do not agree, please do not use the service.
        </p>

        <h2>1. Digital goods</h2>
        <p>
          C4T Hub sells digital study templates designed to be duplicated
          into your personal Notion workspace. A license is granted to
          you, personally and non-transferably, upon confirmed payment.
          Redistribution, resale, or public posting of the templates is
          prohibited.
        </p>

        <h2>2. Account &amp; access</h2>
        <p>
          Access to purchased templates is delivered via a Notion
          duplication link. You are responsible for keeping that link
          private. We may invalidate compromised links at our discretion.
        </p>

        <h2>3. Payments &amp; pricing</h2>
        <p>
          All prices are listed in Hong Kong Dollars (HKD) inclusive of
          applicable local taxes. Payment is processed by a third-party
          payment provider; C4T Hub does not store your full card details.
        </p>

        <h2>4. Consumer protection (HK Cap. 528)</h2>
        <p>
          Your statutory rights under the Trade Descriptions Ordinance
          (Cap. 362) and the Sale of Goods Ordinance (Cap. 26) are not
          affected. Additional refund terms are described in our{" "}
          <a href="/legal/refund">Refund Policy</a>.
        </p>

        <h2>5. Acceptable use</h2>
        <p>
          You agree not to: (a) reverse-engineer or tamper with the
          templates, (b) use the templates to infringe the rights of any
          third party, (c) spam, scrape, or otherwise misuse the service.
        </p>

        <h2>6. Liability</h2>
        <p>
          The templates are provided &ldquo;as is&rdquo;. C4T Hub is not
          responsible for academic outcomes. Use of the templates does not
          guarantee any particular grade or result.
        </p>

        <h2>7. Changes</h2>
        <p>
          We may update these Terms from time to time. Material changes
          will be announced on this page with the updated date below.
        </p>

        <p className="text-muted-foreground">Last updated: May 2026.</p>
      </LegalLayout>
    </SiteShell>
  );
}
