import { Suspense } from "react";

import { SiteShell } from "@/components/layout/SiteShell";
import { ShopClient } from "@/components/product/ShopClient";
import { ShopKickerCount } from "@/components/product/ShopKickerCount";

export const metadata = {
  title: "Shop · C4T Hub",
  description:
    "Every CB core course you need to survive Year 1 & 2. Lecture notes + exercises + cheat sheet + battle plan.",
};

export default function ShopPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 pt-10 md:px-8 md:pt-16">
        <ShopKickerCount />
        <h1
          className="mt-2 text-5xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Course Catalog 📚
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Every CB core course you need to survive Year 1 & 2. Lecture notes +
          exercises + cheat sheet + battle plan.
        </p>
      </section>

      <Suspense fallback={null}>
        <ShopClient />
      </Suspense>

      <div className="h-24" />
    </SiteShell>
  );
}
