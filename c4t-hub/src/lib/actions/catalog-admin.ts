"use server";

import { z } from "zod";

import { getStaticSeedCatalog, productToRow } from "@/lib/supabase/catalog.server";
import { createServiceRoleClient, hasServiceRoleKey } from "@/lib/supabase/service";
import type { Product } from "@/types";

function verifyAdminPassword(pw: string): boolean {
  const expected = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? "matcha2026";
  return pw === expected;
}

const productSchema = z.object({
  id: z.string(),
  slug: z.string(),
  course_code: z.string(),
  title: z.string(),
  faculty: z.enum(["CB", "GE", "CB elective"]),
  year: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
  short_desc: z.string(),
  long_desc: z.string(),
  price_single: z.number().int(),
  price_bundle: z.number().int(),
  original_price: z.number().int(),
  lecture_count: z.number().int(),
  exercise_count: z.number().int(),
  notion_master_url: z.string(),
  thumbnail_url: z.string(),
  gallery_urls: z.array(z.string()),
  is_featured: z.boolean(),
  is_bestseller: z.boolean(),
  review_count: z.number().int(),
  rating: z.number(),
  created_at: z.string(),
}) satisfies z.ZodType<Product>;

export type CatalogActionResult =
  | { ok: true }
  | { ok: false; error: string };

export async function upsertProductAction(input: {
  adminPassword: string;
  product: Product;
}): Promise<CatalogActionResult> {
  if (!verifyAdminPassword(input.adminPassword)) {
    return { ok: false, error: "Invalid admin password." };
  }
  if (!hasServiceRoleKey()) {
    return {
      ok: false,
      error:
        "Missing SUPABASE_SERVICE_ROLE_KEY in .env.local. Admin saves only sync to the cloud when this key is set.",
    };
  }
  const parsed = productSchema.safeParse(input.product);
  if (!parsed.success) {
    return { ok: false, error: "Invalid product payload." };
  }
  try {
    const supabase = createServiceRoleClient();
    const row = productToRow(parsed.data);
    const { error } = await supabase.from("products").upsert(row, {
      onConflict: "slug",
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return { ok: false, error: msg };
  }
}

export async function deleteProductAction(input: {
  adminPassword: string;
  slug: string;
}): Promise<CatalogActionResult> {
  if (!verifyAdminPassword(input.adminPassword)) {
    return { ok: false, error: "Invalid admin password." };
  }
  if (!hasServiceRoleKey()) {
    return {
      ok: false,
      error:
        "Missing SUPABASE_SERVICE_ROLE_KEY. Remove the product locally or add the service role key to sync deletes.",
    };
  }
  const slug = input.slug.trim();
  if (!slug) return { ok: false, error: "Missing slug." };
  try {
    const supabase = createServiceRoleClient();
    const { error } = await supabase.from("products").delete().eq("slug", slug);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return { ok: false, error: msg };
  }
}

/** Inserts/replaces all rows from the built-in seed JSON (bundles + discounts + products). */
export async function pushSeedCatalogAction(input: {
  adminPassword: string;
}): Promise<CatalogActionResult> {
  if (!verifyAdminPassword(input.adminPassword)) {
    return { ok: false, error: "Invalid admin password." };
  }
  if (!hasServiceRoleKey()) {
    return {
      ok: false,
      error: "Missing SUPABASE_SERVICE_ROLE_KEY. Add it to .env.local first.",
    };
  }
  const seed = getStaticSeedCatalog();
  try {
    const supabase = createServiceRoleClient();
    for (const d of seed.discounts) {
      const { error } = await supabase.from("discounts").upsert(
        {
          code: d.code,
          type: d.type,
          value: d.value,
          max_uses: d.max_uses,
          used_count: d.used_count,
          expires_at: d.expires_at,
          applies_to: d.applies_to,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "code" },
      );
      if (error) return { ok: false, error: error.message };
    }
    for (const b of seed.bundles) {
      const { error } = await supabase.from("bundles").upsert(
        {
          id: b.id,
          slug: b.slug,
          title: b.title,
          description: b.description,
          product_slugs: b.product_slugs,
          price: b.price,
          original_price: b.original_price,
          features: b.features,
          is_best_value: b.is_best_value,
          created_at: b.created_at,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "slug" },
      );
      if (error) return { ok: false, error: error.message };
    }
    for (const p of seed.products) {
      const row = productToRow(p);
      const { error } = await supabase.from("products").upsert(row, {
        onConflict: "slug",
      });
      if (error) return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return { ok: false, error: msg };
  }
}
