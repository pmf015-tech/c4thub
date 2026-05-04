"use client";

import Image from "next/image";
import Link from "next/link";
import { Trophy } from "lucide-react";

import { formatHKD } from "@/lib/format";
import {
  getProductThumbnailSrc,
  hasCustomThumbnail,
} from "@/lib/product-image";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const thumbSrc = getProductThumbnailSrc(product);

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="card-surface group relative flex flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[hsl(var(--secondary))]">
        <Image
          src={thumbSrc}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          unoptimized={hasCustomThumbnail(product)}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {product.is_bestseller ? (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--peach))] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-foreground shadow-[0_4px_10px_-4px_hsl(20_50%_40%/0.4)]">
            <Trophy className="h-3 w-3" strokeWidth={2.5} />
            Bestseller
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--accent-strong))]">
          {product.course_code}
        </span>
        <h3
          className="text-xl font-semibold leading-tight text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {product.title}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {product.short_desc}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-2">
            <span
              className="text-2xl font-bold text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {formatHKD(product.price_bundle)}
            </span>
            <span className="text-sm text-muted-foreground line-through">
              {formatHKD(product.original_price)}
            </span>
          </div>
          <span className="btn-sage inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-transform group-hover:scale-[1.03]">
            Buy Now
          </span>
        </div>
      </div>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="card-surface flex flex-col overflow-hidden rounded-3xl">
      <div className="skeleton aspect-[4/3] w-full" />
      <div className="flex flex-col gap-2 p-6">
        <div
          className={cn("skeleton h-3 w-20 rounded-md")}
        />
        <div className="skeleton h-6 w-3/4 rounded-md" />
        <div className="skeleton h-4 w-full rounded-md" />
        <div className="skeleton mt-4 h-10 w-full rounded-full" />
      </div>
    </div>
  );
}
