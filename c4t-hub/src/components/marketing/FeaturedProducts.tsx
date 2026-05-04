"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";

import { useHydrated, useProducts } from "@/lib/store/products";
import { formatHKD } from "@/lib/format";
import {
  getProductThumbnailSrc,
  hasCustomThumbnail,
} from "@/lib/product-image";
import type { Product } from "@/types";

export function FeaturedProducts() {
  const products = useProducts();
  const hydrated = useHydrated();

  const featured = React.useMemo(() => {
    return [...products]
      .filter((p) => p.is_bestseller)
      .sort((a, b) => b.review_count - a.review_count)
      .slice(0, 3);
  }, [products]);

  const total = products.length;

  if (!hydrated) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="mb-10 h-20 skeleton rounded-xl" />
        <div className="grid gap-6 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="card-surface overflow-hidden rounded-3xl"
            >
              <div className="skeleton aspect-[4/3] w-full" />
              <div className="p-6">
                <div className="skeleton h-4 w-20 rounded" />
                <div className="skeleton mt-2 h-8 w-full rounded" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <span className="kicker">Most popular right now</span>
          <h2
            className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            熱門課程筆記 🎯
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 self-start text-sm font-medium text-foreground transition hover:text-[hsl(var(--accent-strong))] md:self-end"
        >
          查看全部 {total} 個課程 <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {featured.map((p) => (
          <FeaturedProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

function FeaturedProductCard({ product }: { product: Product }) {
  const src = getProductThumbnailSrc(product);

  return (
    <article className="card-surface group relative flex flex-col overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[hsl(var(--secondary))]">
        <Image
          src={src}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          unoptimized={hasCustomThumbnail(product)}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--peach))] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-foreground shadow-[0_4px_10px_-4px_hsl(20_50%_40%/0.4)]">
          <Trophy className="h-3 w-3" strokeWidth={2.5} />
          Bestseller
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--accent-strong))]">
          {product.course_code}
        </span>
        <h3
          className="text-xl font-semibold leading-tight text-foreground md:text-2xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {product.title}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-2">
            <span
              className="text-3xl font-bold text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {formatHKD(product.price_bundle)}
            </span>
            <span className="text-sm text-muted-foreground line-through">
              {formatHKD(product.original_price)}
            </span>
          </div>
          <Link
            href={`/shop/${product.slug}`}
            className="btn-sage inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium hover:scale-[1.03]"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </article>
  );
}
