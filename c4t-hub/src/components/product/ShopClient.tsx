"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  ProductCard,
  ProductCardSkeleton,
} from "@/components/product/ProductCard";
import { useProducts, useHydrated } from "@/lib/store/products";
import { cn } from "@/lib/utils";
import type { Faculty, Product } from "@/types";

type SortKey = "default" | "price-asc" | "price-desc" | "bestseller";

const FACULTIES: ReadonlyArray<{ value: "all" | Faculty; label: string }> = [
  { value: "all", label: "All" },
  { value: "CB", label: "CB" },
  { value: "GE", label: "GE" },
  { value: "CB elective", label: "CB elective" },
];

const YEARS: ReadonlyArray<{ value: string; label: string }> = [
  { value: "all", label: "All Yrs" },
  { value: "1", label: "Yr 1" },
  { value: "2", label: "Yr 2" },
  { value: "3", label: "Yr 3" },
  { value: "4", label: "Yr 4" },
];

const SORT_LABELS: Record<SortKey, string> = {
  default: "Default",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  bestseller: "Bestsellers",
};

export function ShopClient() {
  const router = useRouter();
  const params = useSearchParams();
  const products = useProducts();
  const hydrated = useHydrated();

  const faculty = (params.get("faculty") ?? "all") as "all" | Faculty;
  const year = params.get("year") ?? "all";
  const sort = (params.get("sort") as SortKey | null) ?? "default";
  const query = params.get("q") ?? "";

  const update = React.useCallback(
    (patch: Record<string, string>) => {
      const next = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(patch)) {
        if (!v || v === "all" || v === "default") next.delete(k);
        else next.set(k, v);
      }
      router.replace(`/shop?${next.toString()}`, { scroll: false });
    },
    [params, router],
  );

  const filtered = React.useMemo(() => {
    let out = [...products];
    if (faculty !== "all") out = out.filter((p) => p.faculty === faculty);
    if (year !== "all") out = out.filter((p) => String(p.year) === year);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      out = out.filter(
        (p) =>
          p.course_code.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q),
      );
    }

    if (sort === "price-asc") {
      out.sort(
        (a: Product, b: Product) => a.price_bundle - b.price_bundle,
      );
    } else if (sort === "price-desc") {
      out.sort(
        (a: Product, b: Product) => b.price_bundle - a.price_bundle,
      );
    } else if (sort === "bestseller") {
      out.sort((a, b) => b.review_count - a.review_count);
    } else {
      out.sort((a, b) => Number(b.is_featured) - Number(a.is_featured));
    }

    return out;
  }, [products, faculty, year, sort, query]);

  return (
    <>
      <div className="mx-auto mt-10 w-full max-w-7xl px-4 md:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <ChipGroup>
            {FACULTIES.map((f) => (
              <Chip
                key={f.value}
                active={faculty === f.value}
                onClick={() => update({ faculty: f.value })}
              >
                {f.label}
              </Chip>
            ))}
          </ChipGroup>

          <ChipGroup>
            {YEARS.map((y) => (
              <Chip
                key={y.value}
                active={year === y.value}
                onClick={() => update({ year: y.value })}
              >
                {y.label}
              </Chip>
            ))}
          </ChipGroup>

          <div className="ml-auto">
            <SortDropdown
              value={sort}
              onChange={(v) => update({ sort: v })}
            />
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-full border border-[hsl(var(--border))] bg-paper px-5 py-3.5 focus-within:border-[hsl(var(--accent-strong))]">
          <Search className="h-4 w-4 text-muted-foreground" strokeWidth={2} />
          <input
            type="search"
            value={query}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search by course code or name..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            aria-label="Search courses"
          />
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {hydrated ? filtered.length : products.length}
          </span>{" "}
          {filtered.length === 1 ? "course" : "courses"}
        </p>
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
        {!hydrated
          ? Array.from({ length: 6 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))
          : filtered.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      {hydrated && filtered.length === 0 ? (
        <div className="mx-auto mt-20 flex max-w-md flex-col items-center gap-4 text-center">
          <p className="text-sm text-muted-foreground">
            冇 course match 到呢個 filter 🍵
          </p>
          <Button
            onClick={() =>
              update({ faculty: "all", year: "all", q: "" })
            }
            variant="outline"
            size="sm"
          >
            Reset filters
          </Button>
        </div>
      ) : null}
    </>
  );
}

function ChipGroup({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-full bg-[hsl(var(--secondary)/0.6)] p-1">
      {children}
    </div>
  );
}

function Chip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
        active
          ? "bg-[hsl(var(--accent))] text-foreground"
          : "text-foreground/70 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function SortDropdown({
  value,
  onChange,
}: {
  value: SortKey;
  onChange: (v: SortKey) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const wrapRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-paper px-4 py-2 text-sm font-medium text-foreground transition hover:border-[hsl(var(--accent-strong))]"
      >
        <span className="text-muted-foreground">↑↓</span>
        {SORT_LABELS[value]}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? (
        <ul
          role="listbox"
          className="card-surface absolute right-0 z-30 mt-2 min-w-[14rem] overflow-hidden rounded-2xl"
        >
          {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
            <li key={k}>
              <button
                type="button"
                onClick={() => {
                  onChange(k);
                  setOpen(false);
                }}
                className={cn(
                  "block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-[hsl(var(--secondary))]",
                  value === k
                    ? "text-[hsl(var(--accent-strong))]"
                    : "text-foreground/80",
                )}
              >
                {SORT_LABELS[k]}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
