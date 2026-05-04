import Link from "next/link";

import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Checkout cancelled · C4T Hub" };

export default function CheckoutCancelPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-xl px-6 pb-24 pt-24 text-center md:pt-32">
        <h1
          className="text-4xl font-normal leading-[1.05] text-foreground md:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Checkout{" "}
          <em className="not-italic text-muted-foreground">cancelled.</em>
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          冇問題。你個 cart 仲喺度 — 有心情嘅話返嚟 continue。
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button asChild variant="glass" size="md">
            <Link href="/cart">Back to Cart</Link>
          </Button>
          <Button asChild variant="subtle" size="md">
            <Link href="/shop">Keep browsing</Link>
          </Button>
        </div>
      </div>
    </SiteShell>
  );
}
