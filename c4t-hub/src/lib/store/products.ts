/**
 * Phase 2 — currently mocked with localStorage.
 * Seeds from src/lib/seed/products.json, persists mutations to the browser.
 * To wire real backend: replace this module with a Supabase-backed version
 * and keep the same hook API. Schema lives in /docs/SPEC.md §4.
 */

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import seed from "@/lib/seed/products.json";
import type {
  AppliedDiscount,
  Bundle,
  CartItem,
  Discount,
  Product,
} from "@/types";

type ProductsState = {
  products: Product[];
  bundles: Bundle[];
  discounts: Discount[];
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;

  addProduct: (p: Product) => void;
  updateProduct: (slug: string, patch: Partial<Product>) => void;
  deleteProduct: (slug: string) => void;

  addBundle: (b: Bundle) => void;
  updateBundle: (slug: string, patch: Partial<Bundle>) => void;
  deleteBundle: (slug: string) => void;

  addDiscount: (d: Discount) => void;
  updateDiscount: (code: string, patch: Partial<Discount>) => void;
  deleteDiscount: (code: string) => void;

  resetToSeed: () => void;
  importAll: (payload: {
    products?: Product[];
    bundles?: Bundle[];
    discounts?: Discount[];
  }) => void;
};

const seeded = seed as {
  products: Product[];
  bundles: Bundle[];
  discounts: Discount[];
};

export const useProductsStore = create<ProductsState>()(
  persist(
    (set) => ({
      products: seeded.products,
      bundles: seeded.bundles,
      discounts: seeded.discounts,
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),

      addProduct: (p) =>
        set((s) => ({ products: [p, ...s.products] })),
      updateProduct: (slug, patch) =>
        set((s) => ({
          products: s.products.map((p) =>
            p.slug === slug ? { ...p, ...patch } : p,
          ),
        })),
      deleteProduct: (slug) =>
        set((s) => ({
          products: s.products.filter((p) => p.slug !== slug),
        })),

      addBundle: (b) => set((s) => ({ bundles: [b, ...s.bundles] })),
      updateBundle: (slug, patch) =>
        set((s) => ({
          bundles: s.bundles.map((b) =>
            b.slug === slug ? { ...b, ...patch } : b,
          ),
        })),
      deleteBundle: (slug) =>
        set((s) => ({
          bundles: s.bundles.filter((b) => b.slug !== slug),
        })),

      addDiscount: (d) =>
        set((s) => ({ discounts: [d, ...s.discounts] })),
      updateDiscount: (code, patch) =>
        set((s) => ({
          discounts: s.discounts.map((d) =>
            d.code === code ? { ...d, ...patch } : d,
          ),
        })),
      deleteDiscount: (code) =>
        set((s) => ({
          discounts: s.discounts.filter((d) => d.code !== code),
        })),

      resetToSeed: () =>
        set({
          products: seeded.products,
          bundles: seeded.bundles,
          discounts: seeded.discounts,
        }),

      importAll: (payload) =>
        set((s) => ({
          products: payload.products ?? s.products,
          bundles: payload.bundles ?? s.bundles,
          discounts: payload.discounts ?? s.discounts,
        })),
    }),
    {
      name: "c4t.products",
      partialize: (s) => ({
        products: s.products,
        bundles: s.bundles,
        discounts: s.discounts,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export function useProducts(): Product[] {
  return useProductsStore((s) => s.products);
}

export function useBundles(): Bundle[] {
  return useProductsStore((s) => s.bundles);
}

export function useDiscounts(): Discount[] {
  return useProductsStore((s) => s.discounts);
}

export function useProductBySlug(slug: string): Product | undefined {
  return useProductsStore((s) => s.products.find((p) => p.slug === slug));
}

export function useBundleBySlug(slug: string): Bundle | undefined {
  return useProductsStore((s) => s.bundles.find((b) => b.slug === slug));
}

export function useHydrated(): boolean {
  return useProductsStore((s) => s.hasHydrated);
}

export function validateDiscount(
  code: string,
  items: CartItem[],
  discounts: Discount[],
): { ok: true; applied: AppliedDiscount } | { ok: false; reason: string } {
  const normalized = code.trim().toUpperCase();
  const d = discounts.find((x) => x.code.toUpperCase() === normalized);
  if (!d) return { ok: false, reason: "Code not found" };
  if (d.expires_at && new Date(d.expires_at).getTime() < Date.now()) {
    return { ok: false, reason: "Code expired" };
  }
  if (d.used_count >= d.max_uses) {
    return { ok: false, reason: "Code fully redeemed" };
  }

  const eligible = items.filter((i) => {
    if (d.applies_to === "all") return true;
    if (d.applies_to === "bundles") return i.type === "bundle";
    if (d.applies_to === "singles") return i.type !== "bundle";
    return true;
  });

  if (eligible.length === 0) {
    return {
      ok: false,
      reason:
        d.applies_to === "bundles"
          ? "Code applies to bundles only"
          : "Code applies to single items only",
    };
  }

  const eligibleSubtotal = eligible.reduce(
    (sum, i) => sum + i.unit_price * i.qty,
    0,
  );
  const amount =
    d.type === "percent"
      ? Math.round((eligibleSubtotal * d.value) / 100)
      : Math.min(d.value, eligibleSubtotal);

  return { ok: true, applied: { code: d.code, amount } };
}
