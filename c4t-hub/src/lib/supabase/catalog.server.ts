import seed from "@/lib/seed/products.json";
import type { Bundle, Discount, Product } from "@/types";

import { tryGetPublicSupabaseEnv } from "@/lib/supabase/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type CatalogPayload = {
  products: Product[];
  bundles: Bundle[];
  discounts: Discount[];
};

type ProductRow = {
  id: string;
  slug: string;
  course_code: string;
  title: string;
  faculty: string;
  year: number;
  short_desc: string;
  long_desc: string;
  price_single: number;
  price_bundle: number;
  original_price: number;
  lecture_count: number;
  exercise_count: number;
  notion_master_url: string;
  thumbnail_url: string;
  gallery_urls: unknown;
  is_featured: boolean;
  is_bestseller: boolean;
  review_count: number;
  rating: number | string;
  created_at: string;
};

type BundleRow = {
  id: string;
  slug: string;
  title: string;
  description: string;
  product_slugs: unknown;
  price: number;
  original_price: number;
  features: unknown;
  is_best_value: boolean;
  created_at: string;
};

type DiscountRow = {
  code: string;
  type: "percent" | "fixed";
  value: number;
  max_uses: number;
  used_count: number;
  expires_at: string | null;
  applies_to: "all" | "bundles" | "singles";
};

function isFaculty(v: string): v is Product["faculty"] {
  return v === "CB" || v === "GE" || v === "CB elective";
}

function rowToProduct(row: ProductRow): Product {
  const faculty = isFaculty(row.faculty) ? row.faculty : "CB";
  const y = Math.min(4, Math.max(1, Math.round(Number(row.year)))) as
    | 1
    | 2
    | 3
    | 4;
  const gallery = Array.isArray(row.gallery_urls)
    ? (row.gallery_urls as string[])
    : [];
  return {
    id: row.id,
    slug: row.slug,
    course_code: row.course_code,
    title: row.title,
    faculty,
    year: y,
    short_desc: row.short_desc,
    long_desc: row.long_desc,
    price_single: row.price_single,
    price_bundle: row.price_bundle,
    original_price: row.original_price,
    lecture_count: row.lecture_count,
    exercise_count: row.exercise_count,
    notion_master_url: row.notion_master_url,
    thumbnail_url: row.thumbnail_url,
    gallery_urls: gallery,
    is_featured: row.is_featured,
    is_bestseller: row.is_bestseller,
    review_count: row.review_count,
    rating: Number(row.rating),
    created_at:
      typeof row.created_at === "string"
        ? row.created_at
        : new Date(row.created_at).toISOString(),
  };
}

function rowToBundle(row: BundleRow): Bundle {
  const slugs = Array.isArray(row.product_slugs)
    ? (row.product_slugs as string[])
    : [];
  const features = Array.isArray(row.features)
    ? (row.features as string[])
    : [];
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    product_slugs: slugs,
    price: row.price,
    original_price: row.original_price,
    features,
    is_best_value: row.is_best_value,
    created_at:
      typeof row.created_at === "string"
        ? row.created_at
        : new Date(row.created_at).toISOString(),
  };
}

function rowToDiscount(row: DiscountRow): Discount {
  return {
    code: row.code,
    type: row.type,
    value: row.value,
    max_uses: row.max_uses,
    used_count: row.used_count,
    expires_at: row.expires_at,
    applies_to: row.applies_to,
  };
}

/** Built-in JSON fallback when DB is empty or unreachable. */
export function getStaticSeedCatalog(): CatalogPayload {
  const data = seed as CatalogPayload;
  return {
    products: data.products,
    bundles: data.bundles,
    discounts: data.discounts,
  };
}

/**
 * Loads catalog from Supabase (anon, RLS read). Falls back to seed JSON if
 * tables are missing, empty, or on error.
 */
export async function loadCatalogForLayout(): Promise<CatalogPayload> {
  if (!tryGetPublicSupabaseEnv()) {
    return getStaticSeedCatalog();
  }
  try {
    const supabase = await createServerSupabaseClient();
    const [pRes, bRes, dRes] = await Promise.all([
      supabase.from("products").select("*").order("created_at", { ascending: true }),
      supabase.from("bundles").select("*").order("created_at", { ascending: true }),
      supabase.from("discounts").select("*"),
    ]);

    if (pRes.error || bRes.error || dRes.error) {
      console.warn(
        "[catalog] Supabase read failed, using seed:",
        pRes.error?.message ?? bRes.error?.message ?? dRes.error?.message,
      );
      return getStaticSeedCatalog();
    }

    const products = (pRes.data as ProductRow[] | null)?.map(rowToProduct) ?? [];
    const bundles = (bRes.data as BundleRow[] | null)?.map(rowToBundle) ?? [];
    const discounts =
      (dRes.data as DiscountRow[] | null)?.map(rowToDiscount) ?? [];

    if (
      products.length === 0 &&
      bundles.length === 0 &&
      discounts.length === 0
    ) {
      return getStaticSeedCatalog();
    }

    return { products, bundles, discounts };
  } catch (e) {
    console.warn("[catalog] Falling back to seed:", e);
    return getStaticSeedCatalog();
  }
}

/** Maps app Product to DB insert/update payload (service role). */
export function productToRow(p: Product): Record<string, unknown> {
  return {
    id: p.id,
    slug: p.slug,
    course_code: p.course_code,
    title: p.title,
    faculty: p.faculty,
    year: p.year,
    short_desc: p.short_desc,
    long_desc: p.long_desc,
    price_single: p.price_single,
    price_bundle: p.price_bundle,
    original_price: p.original_price,
    lecture_count: p.lecture_count,
    exercise_count: p.exercise_count,
    notion_master_url: p.notion_master_url,
    thumbnail_url: p.thumbnail_url,
    gallery_urls: p.gallery_urls,
    is_featured: p.is_featured,
    is_bestseller: p.is_bestseller,
    review_count: p.review_count,
    rating: p.rating,
    created_at: p.created_at,
    updated_at: new Date().toISOString(),
  };
}
