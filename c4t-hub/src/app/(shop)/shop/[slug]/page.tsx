"use client";

import { notFound } from "next/navigation";
import { use } from "react";

import { SiteShell } from "@/components/layout/SiteShell";
import { ProductDetail } from "@/components/product/ProductDetail";
import { useProductBySlug, useHydrated } from "@/lib/store/products";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = useProductBySlug(slug);
  const hydrated = useHydrated();

  if (hydrated && !product) notFound();

  return (
    <SiteShell>
      {product ? (
        <ProductDetail product={product} />
      ) : (
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="skeleton h-10 w-48 rounded-md bg-[hsl(var(--secondary)/0.5)]" />
          <div className="mt-4 skeleton h-6 w-72 rounded-md bg-[hsl(var(--secondary)/0.5)]" />
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <div className="skeleton aspect-[5/4] w-full rounded-2xl bg-[hsl(var(--secondary)/0.5)]" />
            <div className="flex flex-col gap-3">
              <div className="skeleton h-10 w-3/4 rounded-md bg-[hsl(var(--secondary)/0.5)]" />
              <div className="skeleton h-5 w-1/2 rounded-md bg-[hsl(var(--secondary)/0.4)]" />
              <div className="skeleton h-24 w-full rounded-md bg-[hsl(var(--secondary)/0.4)]" />
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
