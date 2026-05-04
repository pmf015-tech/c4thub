"use client";

import { Check, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MatchaLeaf } from "@/components/brand/MatchaLeaf";
import { useBundles, useProducts } from "@/lib/store/products";
import { useCartStore } from "@/lib/store/cart";
import { formatHKD } from "@/lib/format";
import type { Bundle } from "@/types";

export function BundlesClient() {
  const bundles = useBundles();
  const products = useProducts();
  const addItem = useCartStore((s) => s.addItem);

  const addBundleToCart = (bundle: Bundle) => {
    addItem({
      id: `bundle-${bundle.slug}`,
      slug: bundle.slug,
      title: bundle.title,
      type: "bundle",
      unit_price: bundle.price,
      qty: 1,
    });
    toast.success("Bundle added", { description: bundle.title });
  };

  return (
    <>
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-3">
        {bundles.map((bundle) => {
          const savings = Math.round(
            ((bundle.original_price - bundle.price) /
              bundle.original_price) *
              100,
          );
          return (
            <article
              key={bundle.id}
              className="liquid-glass relative flex flex-col gap-5 rounded-2xl p-6"
            >
              {bundle.is_best_value ? (
                <Badge variant="gold" className="absolute right-5 top-5">
                  Best Value
                </Badge>
              ) : null}

              <div className="relative aspect-[5/3] w-full overflow-hidden rounded-xl bg-[hsl(var(--secondary)/0.5)]">
                <MatchaLeaf className="absolute -right-4 -top-4 h-44 w-44 opacity-70" />
                <div className="absolute inset-0 flex items-end p-4">
                  <span
                    className="text-2xl text-foreground/80"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {bundle.product_slugs.length} courses
                  </span>
                </div>
              </div>

              <h2
                className="text-2xl leading-tight text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {bundle.title}
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {bundle.description}
              </p>

              <ul className="flex flex-col gap-2">
                {bundle.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-foreground/90"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[hsl(var(--accent))]"
                      strokeWidth={2.5}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-baseline gap-2">
                <span className="text-sm text-muted-foreground/60 line-through">
                  {formatHKD(bundle.original_price)}
                </span>
                <span
                  className="text-3xl text-foreground"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {formatHKD(bundle.price)}
                </span>
                <Badge variant="matcha">Save {savings}%</Badge>
              </div>

              <Button
                variant={bundle.is_best_value ? "gold" : "glass"}
                size="md"
                onClick={() => addBundleToCart(bundle)}
              >
                <ShoppingCart className="h-4 w-4" strokeWidth={1.75} />
                Add Bundle to Cart
              </Button>
            </article>
          );
        })}
      </div>

      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <h2
          className="text-2xl text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Compare bundles
        </h2>
        <div className="mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                {bundles.map((b) => (
                  <TableHead key={b.id} className="text-center">
                    {b.title.replace(" Survival Pack", "")}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm text-foreground">
                        {p.course_code}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {p.title}
                      </span>
                    </div>
                  </TableCell>
                  {bundles.map((b) => (
                    <TableCell key={b.id} className="text-center">
                      {b.product_slugs.includes(p.slug) ? (
                        <Check className="mx-auto h-4 w-4 text-[hsl(var(--accent))]" />
                      ) : (
                        <span className="text-muted-foreground/40">—</span>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
              <TableRow>
                <TableCell className="font-medium">Price</TableCell>
                {bundles.map((b) => (
                  <TableCell key={b.id} className="text-center">
                    <span
                      className="text-base text-foreground"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {formatHKD(b.price)}
                    </span>
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>
    </>
  );
}
