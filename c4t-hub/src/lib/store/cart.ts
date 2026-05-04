/**
 * Phase 3 — persisted cart in localStorage.
 * To wire real checkout: keep the same interface; swap mocked applyDiscount
 * and the /checkout flow for real Stripe + Supabase order creation.
 */

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { AppliedDiscount, CartItem } from "@/types";

type CartState = {
  items: CartItem[];
  discount: AppliedDiscount | null;
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;

  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  applyDiscount: (d: AppliedDiscount) => void;
  clearDiscount: () => void;
  clear: () => void;

  getSubtotal: () => number;
  getTotal: () => number;
  getItemCount: () => number;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      discount: null,
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === item.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, qty: i.qty + item.qty } : i,
              ),
            };
          }
          return { items: [...state.items, item] };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
          discount: state.items.length === 1 ? null : state.discount,
        })),

      updateQty: (id, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, qty: Math.max(1, qty) } : i,
          ),
        })),

      applyDiscount: (d) => set({ discount: d }),
      clearDiscount: () => set({ discount: null }),

      clear: () => set({ items: [], discount: null }),

      getSubtotal: () =>
        get().items.reduce((sum, i) => sum + i.unit_price * i.qty, 0),

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const discount = get().discount?.amount ?? 0;
        return Math.max(0, subtotal - discount);
      },

      getItemCount: () => get().items.reduce((sum, i) => sum + i.qty, 0),
    }),
    {
      name: "c4t.cart",
      partialize: (s) => ({ items: s.items, discount: s.discount }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
