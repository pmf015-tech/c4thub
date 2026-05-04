import { SiteShell } from "@/components/layout/SiteShell";
import { LegalLayout } from "@/components/layout/LegalLayout";

export const metadata = { title: "Refund Policy · C4T Hub" };

export default function RefundPage() {
  return (
    <SiteShell>
      <LegalLayout title="Refund Policy">
        <p>
          Because our templates are digital, most purchases are final once
          the Notion duplication link is used. We try to be fair — here is
          exactly how we handle refunds.
        </p>

        <h2>1. 7-day guarantee</h2>
        <p>
          If you have not yet accessed the Notion duplication link, you
          may request a full refund within 7 days of purchase, no
          questions asked.
        </p>

        <h2>2. After access</h2>
        <p>
          Once the duplication link has been used, refunds are only
          available in cases of materially missing or defective content
          which we cannot reasonably remedy within 7 business days.
        </p>

        <h2>3. How to request a refund</h2>
        <p>
          Email{" "}
          <a href="mailto:hello@c4thub.com">hello@c4thub.com</a> with your
          order ID and a short description. We aim to respond within 24
          hours (Mon–Fri).
        </p>

        <h2>4. Consumer protection</h2>
        <p>
          This policy does not limit any statutory rights you may have
          under HK Cap. 528 (Trade Descriptions) or related ordinances.
        </p>

        <p className="text-muted-foreground">Last updated: May 2026.</p>
      </LegalLayout>
    </SiteShell>
  );
}
