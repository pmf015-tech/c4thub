"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { MatchaLeaf } from "@/components/brand/MatchaLeaf";
import { useOrdersStore } from "@/lib/store/orders";
import { formatHKD } from "@/lib/format";

export function CheckoutSuccessClient() {
  const params = useSearchParams();
  const orderId = params.get("orderId");
  const getOrder = useOrdersStore((s) => s.getOrder);
  const hydrated = useOrdersStore((s) => s.hasHydrated);

  const order = orderId ? getOrder(orderId) : undefined;

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24">
        <div className="skeleton h-10 w-2/3 rounded-md bg-[hsl(var(--secondary)/0.5)]" />
        <div className="mt-4 skeleton h-5 w-1/2 rounded-md bg-[hsl(var(--secondary)/0.4)]" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1
          className="text-3xl text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Order not found.
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This link expired, or the order isn&apos;t in this browser.
        </p>
        <div className="mt-6">
          <Button asChild variant="glass" size="md">
            <Link href="/shop">Back to Shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  const maskedEmail = "you@cityu.edu.hk";

  return (
    <div className="relative mx-auto max-w-2xl px-6 pb-24 pt-20 md:pt-28">
      <MatchaLeaf
        className="pointer-events-none absolute -left-20 top-10 h-80 w-80 opacity-[0.08]"
        aria-hidden
      />
      <h1
        className="text-4xl font-normal leading-[1.05] text-foreground md:text-6xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        🍵 Payment{" "}
        <em className="not-italic text-muted-foreground">received.</em>
      </h1>
      <p className="mt-4 text-base text-muted-foreground md:text-lg">
        Order <span className="text-foreground">{order.id}</span> · Check
        your email in 60 seconds for your Notion templates.
      </p>

      <div className="liquid-glass mt-10 rounded-2xl p-5">
        <h2 className="text-sm uppercase tracking-widest text-muted-foreground">
          Summary
        </h2>
        <ul className="mt-4 flex flex-col gap-3">
          {order.items.map((it) => (
            <li
              key={it.id}
              className="flex items-baseline justify-between gap-3 text-sm"
            >
              <span className="min-w-0 flex-1 truncate text-foreground">
                {it.title}{" "}
                <span className="text-xs text-muted-foreground">
                  ×{it.qty}
                </span>
              </span>
              <span className="text-foreground">
                {formatHKD(it.unit_price * it.qty)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-[hsl(var(--border))] pt-3 text-sm">
          <Row label="Subtotal" value={formatHKD(order.subtotal)} />
          {order.discount ? (
            <Row
              label={`Discount (${order.discount.code})`}
              value={
                <span className="text-[hsl(var(--accent))]">
                  − {formatHKD(order.discount.amount)}
                </span>
              }
            />
          ) : null}
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-muted-foreground">Total</span>
            <span
              className="text-2xl text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {formatHKD(order.total)}
            </span>
          </div>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          📩 Email sent to {maskedEmail} (mock).
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="glass" size="md">
          <Link href="/library">Open My Library →</Link>
        </Button>
        <Button asChild variant="subtle" size="md">
          <Link href="/shop">Keep browsing</Link>
        </Button>
      </div>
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
    <div className="flex items-center justify-between py-1">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-foreground">{value}</span>
    </div>
  );
}
