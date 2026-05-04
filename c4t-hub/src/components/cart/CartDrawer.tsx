"use client";

import * as React from "react";
import Link from "next/link";
import { ShoppingCart, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import { formatHKD } from "@/lib/format";
import { cn } from "@/lib/utils";

export function CartDrawer({ className }: { className?: string }) {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const count = useCartStore((s) => s.getItemCount());

  const [bounce, setBounce] = React.useState(0);
  const prevCount = React.useRef(count);

  React.useEffect(() => {
    if (!hasHydrated) return;
    if (count > prevCount.current) setBounce((b) => b + 1);
    prevCount.current = count;
  }, [count, hasHydrated]);

  return (
    <Sheet>
      <SheetTrigger
        aria-label="Open cart"
        className={cn(
          "relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(var(--accent))] text-foreground shadow-[0_2px_4px_hsl(40_25%_30%/0.12)] transition-transform duration-300 hover:scale-[1.05]",
          className,
        )}
      >
        <ShoppingCart className="h-4 w-4" strokeWidth={2} />
        <span className="sr-only">Cart</span>
        {hasHydrated ? (
          <AnimatePresence>
            <motion.span
              key={`badge-${bounce}`}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
              className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[hsl(var(--peach))] px-1 text-[10px] font-semibold text-foreground"
            >
              {count}
            </motion.span>
          </AnimatePresence>
        ) : null}
      </SheetTrigger>

      <SheetContent className="w-[min(100%,24rem)] gap-6 overflow-y-auto">
        <div className="mt-8 flex items-baseline justify-between">
          <h2
            className="text-2xl text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your Cart
          </h2>
          <span className="text-xs text-muted-foreground">
            {count} {count === 1 ? "item" : "items"}
          </span>
        </div>

        {count === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-muted-foreground">
              你個 cart 空空如也 🍵
            </p>
            <Button asChild variant="sage" size="sm">
              <Link href="/shop">Browse Templates</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="mt-6 flex flex-col gap-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="card-surface flex items-start justify-between gap-3 rounded-xl p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.type === "lecture"
                        ? `Single lecture L${item.lecture_number ?? ""}`
                        : item.type === "bundle"
                          ? "Bundle"
                          : "Full course"}
                      {" · "}×{item.qty}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="text-sm text-foreground">
                      {formatHKD(item.unit_price * item.qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-muted-foreground transition hover:text-[hsl(0_70%_75%)]"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-baseline justify-between border-t border-[hsl(var(--border))] pt-4">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span
                className="text-xl text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {formatHKD(getSubtotal())}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <Button asChild variant="outline" size="md">
                <Link href="/cart">Review Cart</Link>
              </Button>
              <Button asChild variant="sage" size="md">
                <Link href="/cart?checkout=1">Checkout →</Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
