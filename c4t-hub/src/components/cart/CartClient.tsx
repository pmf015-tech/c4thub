"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Minus, Plus, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MatchaLeaf } from "@/components/brand/MatchaLeaf";
import { useCartStore } from "@/lib/store/cart";
import { useOrdersStore } from "@/lib/store/orders";
import {
  useDiscounts,
  useHydrated,
  useProductsStore,
  validateDiscount,
} from "@/lib/store/products";
import { formatHKD, generateOrderId } from "@/lib/format";

export function CartClient() {
  const router = useRouter();
  const params = useSearchParams();

  const items = useCartStore((s) => s.items);
  const discount = useCartStore((s) => s.discount);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyDiscount = useCartStore((s) => s.applyDiscount);
  const clearDiscount = useCartStore((s) => s.clearDiscount);
  const clear = useCartStore((s) => s.clear);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const getTotal = useCartStore((s) => s.getTotal);
  const cartHydrated = useCartStore((s) => s.hasHydrated);

  const discounts = useDiscounts();
  const productsHydrated = useHydrated();
  const updateDiscountUsage = useProductsStore((s) => s.updateDiscount);

  const addOrder = useOrdersStore((s) => s.addOrder);

  const [code, setCode] = React.useState("");

  const autoCheckout = params.get("checkout") === "1";

  const handleApply = () => {
    const result = validateDiscount(code, items, discounts);
    if (!result.ok) {
      toast.error("Invalid code", { description: result.reason });
      return;
    }
    applyDiscount(result.applied);
    toast.success(`Code ${result.applied.code} applied`, {
      description: `Saved ${formatHKD(result.applied.amount)}`,
    });
    setCode("");
  };

  const handleCheckout = React.useCallback(() => {
    if (items.length === 0) return;

    const subtotal = getSubtotal();
    const total = getTotal();
    const orderId = generateOrderId();

    addOrder({
      id: orderId,
      items,
      subtotal,
      discount,
      total,
      email: null,
      created_at: new Date().toISOString(),
    });

    if (discount) {
      const d = discounts.find((x) => x.code === discount.code);
      if (d) {
        updateDiscountUsage(d.code, { used_count: d.used_count + 1 });
      }
    }

    clear();
    router.push(`/checkout/success?orderId=${orderId}`);
  }, [
    addOrder,
    clear,
    discount,
    discounts,
    getSubtotal,
    getTotal,
    items,
    router,
    updateDiscountUsage,
  ]);

  React.useEffect(() => {
    if (autoCheckout && cartHydrated && items.length > 0) {
      handleCheckout();
    }
  }, [autoCheckout, cartHydrated, items.length, handleCheckout]);

  if (!cartHydrated || !productsHydrated) {
    return <div className="mt-10 h-40 skeleton rounded-2xl bg-[hsl(var(--secondary)/0.3)]" />;
  }

  if (items.length === 0) {
    return (
      <div className="mt-16 flex flex-col items-center gap-5 text-center">
        <MatchaLeaf className="h-40 w-40 opacity-30" />
        <p className="text-sm text-muted-foreground">
          你個 cart 空空如也 🍵
        </p>
        <Button asChild variant="glass" size="md">
          <Link href="/shop">Browse Templates</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="liquid-glass flex items-start gap-4 rounded-2xl p-4"
          >
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[hsl(var(--secondary)/0.5)]">
              <MatchaLeaf className="absolute inset-0 h-full w-full opacity-70" />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Link
                href={
                  item.type === "bundle"
                    ? "/bundles"
                    : `/shop/${item.slug}`
                }
                className="truncate text-sm font-medium text-foreground hover:text-[hsl(var(--accent))]"
              >
                {item.title}
              </Link>
              <span className="text-xs text-muted-foreground">
                {item.type === "lecture"
                  ? `Single lecture L${item.lecture_number ?? ""}`
                  : item.type === "bundle"
                    ? "Bundle"
                    : "Full course"}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatHKD(item.unit_price)} each
              </span>

              <div className="mt-2 flex items-center gap-2">
                <QtyStepper
                  value={item.qty}
                  onChange={(q) => updateQty(item.id, q)}
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground transition hover:text-[hsl(0_70%_75%)]"
                  aria-label={`Remove ${item.title}`}
                >
                  <X className="h-3.5 w-3.5" /> Remove
                </button>
              </div>
            </div>

            <div
              className="shrink-0 text-right text-sm text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {formatHKD(item.unit_price * item.qty)}
            </div>
          </li>
        ))}
      </ul>

      <aside className="liquid-glass sticky top-6 h-fit rounded-2xl p-5">
        <h2
          className="text-xl text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Summary
        </h2>

        <dl className="mt-4 flex flex-col gap-2 text-sm">
          <Row label="Subtotal" value={formatHKD(getSubtotal())} />
          {discount ? (
            <Row
              label={
                <span className="flex items-center gap-2">
                  <span>{discount.code}</span>
                  <button
                    type="button"
                    onClick={clearDiscount}
                    className="text-xs text-muted-foreground hover:text-foreground"
                  >
                    (remove)
                  </button>
                </span>
              }
              value={
                <span className="text-[hsl(var(--accent))]">
                  − {formatHKD(discount.amount)}
                </span>
              }
            />
          ) : null}
          <div className="mt-2 flex items-baseline justify-between border-t border-[hsl(var(--border))] pt-3">
            <dt className="text-sm text-muted-foreground">Total</dt>
            <dd
              className="text-2xl text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {formatHKD(getTotal())}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex gap-2">
          <Input
            placeholder="Discount code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <Button
            variant="subtle"
            size="md"
            type="button"
            onClick={handleApply}
            disabled={!code.trim()}
          >
            Apply
          </Button>
        </div>

        <Button
          variant="gold"
          size="lg"
          type="button"
          className="mt-5 w-full"
          onClick={handleCheckout}
        >
          Checkout →
        </Button>

        <p className="mt-3 text-[11px] text-muted-foreground/80">
          {/* TODO Phase 5: replace this mock with Stripe Checkout redirect. */}
          🔒 Payment is mocked in Phase 2 — no card will be charged.
        </p>
      </aside>
    </div>
  );
}

function Row({
  label,
  value,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-foreground">{value}</dd>
    </div>
  );
}

function QtyStepper({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.4)] p-0.5">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
        aria-label="Decrease quantity"
      >
        <Minus className="h-3 w-3" />
      </button>
      <span className="min-w-[1.5rem] text-center text-xs text-foreground">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
        aria-label="Increase quantity"
      >
        <Plus className="h-3 w-3" />
      </button>
    </div>
  );
}
