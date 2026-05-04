"use client";

import { useProducts } from "@/lib/store/products";

export function ShopKickerCount() {
  const products = useProducts();
  return (
    <span className="font-accent text-lg text-[hsl(var(--accent-strong))]">
      {products.length} courses · Phase 1
    </span>
  );
}
