import { Suspense } from "react";

import { SiteShell } from "@/components/layout/SiteShell";
import { CartClient } from "@/components/cart/CartClient";

export const metadata = {
  title: "Your Cart · C4T Hub",
};

export default function CartPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:pt-24">
        <h1
          className="text-4xl font-normal leading-[1.05] text-foreground md:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Your <em className="not-italic text-muted-foreground">Cart.</em>
        </h1>

        <Suspense fallback={null}>
          <CartClient />
        </Suspense>
      </div>
    </SiteShell>
  );
}
