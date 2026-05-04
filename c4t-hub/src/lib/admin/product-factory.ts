import { slugify } from "@/lib/format";
import type { Faculty, Product } from "@/types";

export function validateProductSlug(raw: string): string | null {
  const s = slugify(raw);
  if (s.length < 2) return null;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)) return null;
  return s;
}

export function buildNewProduct(input: {
  slug: string;
  course_code: string;
  title: string;
  faculty: Faculty;
  year: 1 | 2 | 3 | 4;
  short_desc: string;
  long_desc: string;
  price_single: number;
  price_bundle: number;
  original_price: number;
  thumbnail_url: string;
  is_featured?: boolean;
  is_bestseller?: boolean;
}): Product {
  const id = `p_${input.slug.replace(/-/g, "_")}`;
  return {
    id,
    slug: input.slug,
    course_code: input.course_code.trim().toUpperCase(),
    title: input.title.trim(),
    faculty: input.faculty,
    year: input.year,
    short_desc: input.short_desc.trim(),
    long_desc: input.long_desc.trim(),
    price_single: input.price_single,
    price_bundle: input.price_bundle,
    original_price: input.original_price,
    lecture_count: 11,
    exercise_count: 8,
    notion_master_url: `https://notion.so/${input.slug}`,
    thumbnail_url: input.thumbnail_url.trim(),
    gallery_urls: [],
    is_featured: input.is_featured ?? false,
    is_bestseller: input.is_bestseller ?? false,
    review_count: 0,
    rating: 5,
    created_at: new Date().toISOString(),
  };
}
