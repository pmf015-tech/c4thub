"use client";

import * as React from "react";

import type { CatalogPayload } from "@/lib/supabase/catalog.server";
import { useProductsStore } from "@/lib/store/products";

/**
 * Injects SSR-fetched catalog into the client store after persist rehydration,
 * so server data wins over stale localStorage.
 */
export function CatalogHydrator({ catalog }: { catalog: CatalogPayload }) {
  const importAll = useProductsStore((s) => s.importAll);

  React.useEffect(() => {
    const apply = () => {
      importAll(catalog);
    };
    if (useProductsStore.persist.hasHydrated()) {
      apply();
      return;
    }
    return useProductsStore.persist.onFinishHydration(apply);
  }, [catalog, importAll]);

  return null;
}
