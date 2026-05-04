/**
 * Phase 2 — admin is a single password gate backed by localStorage.
 * TODO Phase 7: replace with Supabase row-level security on a users table
 * (role = 'admin').
 */

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type AdminState = {
  authed: boolean;
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  login: () => void;
  logout: () => void;
};

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      authed: false,
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),
      login: () => set({ authed: true }),
      logout: () => set({ authed: false }),
    }),
    {
      name: "c4t.admin.authed",
      partialize: (s) => ({ authed: s.authed }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export function getAdminPassword(): string {
  return process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "matcha2026";
}
