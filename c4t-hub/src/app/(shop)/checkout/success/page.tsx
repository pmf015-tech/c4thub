import { Suspense } from "react";

import { SiteShell } from "@/components/layout/SiteShell";
import { CheckoutSuccessClient } from "@/components/cart/CheckoutSuccessClient";

export const metadata = { title: "Payment received · C4T Hub" };

export default function CheckoutSuccessPage() {
  return (
    <SiteShell>
      <Suspense fallback={null}>
        <CheckoutSuccessClient />
      </Suspense>
    </SiteShell>
  );
}
