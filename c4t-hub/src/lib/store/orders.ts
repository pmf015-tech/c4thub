/**
 * Phase 3 — currently mocked with localStorage.
 * To wire real backend: move orders to Supabase `orders` table + Stripe
 * webhook. Schema lives in /docs/SPEC.md §4.
 */

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Order } from "@/types";

type OrdersState = {
  orders: Order[];
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;

  addOrder: (order: Order) => void;
  getOrder: (id: string) => Order | undefined;
  importAll: (orders: Order[]) => void;
};

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),

      addOrder: (order) =>
        set((s) => ({ orders: [order, ...s.orders] })),

      getOrder: (id) => get().orders.find((o) => o.id === id),

      importAll: (orders) => set({ orders }),
    }),
    {
      name: "c4t.orders",
      partialize: (s) => ({ orders: s.orders }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
