import type { Bundle, Discount, Product } from "@/types";

import { loadCatalogForLayout } from "@/lib/supabase/catalog.server";

export async function getAllProducts(): Promise<Product[]> {
  const catalog = await loadCatalogForLayout();
  return catalog.products;
}

export async function getAllBundles(): Promise<Bundle[]> {
  const catalog = await loadCatalogForLayout();
  return catalog.bundles;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const catalog = await loadCatalogForLayout();
  return catalog.products.find((p) => p.slug === slug);
}

export async function getProductCount(): Promise<number> {
  const products = await getAllProducts();
  return products.length;
}
