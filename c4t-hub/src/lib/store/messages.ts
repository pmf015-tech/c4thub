/**
 * Phase 2 — contact submissions stored in localStorage.
 * To wire real backend: POST to Supabase `contact_submissions` table.
 */

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { ContactSubmission } from "@/types";

type MessagesState = {
  submissions: ContactSubmission[];
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;

  addSubmission: (s: ContactSubmission) => void;
  importAll: (items: ContactSubmission[]) => void;
};

export const useMessagesStore = create<MessagesState>()(
  persist(
    (set) => ({
      submissions: [],
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),

      addSubmission: (s) =>
        set((state) => ({ submissions: [s, ...state.submissions] })),

      importAll: (items) => set({ submissions: items }),
    }),
    {
      name: "c4t.contactSubmissions",
      partialize: (s) => ({ submissions: s.submissions }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
