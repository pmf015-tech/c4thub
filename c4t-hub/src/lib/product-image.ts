import type { Product } from "@/types";

const FALLBACK_IMAGES: ReadonlyArray<string> = [
  "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80",
];

/** Deterministic Unsplash pick when no custom thumbnail is set. */
export function pickFallbackImage(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash + slug.charCodeAt(i)) % FALLBACK_IMAGES.length;
  }
  return FALLBACK_IMAGES[hash] ?? FALLBACK_IMAGES[0];
}

/**
 * Returns a display URL for the product card / detail image.
 * Prefers `thumbnail_url` when set; otherwise uses a deterministic fallback.
 */
export function getProductThumbnailSrc(product: Product): string {
  const u = product.thumbnail_url?.trim();
  if (u) return u;
  return pickFallbackImage(product.slug);
}

export function hasCustomThumbnail(product: Product): boolean {
  return Boolean(product.thumbnail_url?.trim());
}
