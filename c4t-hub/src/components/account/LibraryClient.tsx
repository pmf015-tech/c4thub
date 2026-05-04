"use client";

import Link from "next/link";
import { ExternalLink, Mail, FileText } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { MatchaLeaf } from "@/components/brand/MatchaLeaf";
import { useOrdersStore } from "@/lib/store/orders";

export function LibraryClient() {
  const orders = useOrdersStore((s) => s.orders);
  const hydrated = useOrdersStore((s) => s.hasHydrated);

  if (!hydrated) {
    return <div className="mt-10 h-40 skeleton rounded-2xl bg-[hsl(var(--secondary)/0.3)]" />;
  }

  if (orders.length === 0) {
    return (
      <div className="mt-16 flex flex-col items-center gap-5 text-center">
        <MatchaLeaf className="h-40 w-40 opacity-30" />
        <p className="max-w-sm text-sm text-muted-foreground">
          Sign in 之後就可以喺度睇返你買過嘅 templates。
        </p>
        <Button
          variant="glass"
          size="md"
          onClick={() =>
            toast.info("Magic link auth coming in Phase 7", {
              description: "For now, your purchases live in this browser.",
            })
          }
        >
          Sign In with Email
        </Button>
        <Button asChild variant="subtle" size="sm">
          <Link href="/shop">Browse Shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <ul className="mt-10 flex flex-col gap-4">
      {orders.map((o) => (
        <li key={o.id} className="liquid-glass rounded-2xl p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs text-muted-foreground">Order</p>
              <p
                className="text-lg text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {o.id}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {new Date(o.created_at).toLocaleDateString("en-HK", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>

          <ul className="mt-4 flex flex-col gap-3">
            {o.items.map((item) => (
              <li
                key={item.id}
                className="flex flex-col items-start justify-between gap-3 border-t border-[hsl(var(--border))] pt-3 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm text-foreground">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.type === "lecture"
                      ? `Single lecture L${item.lecture_number ?? ""}`
                      : item.type === "bundle"
                        ? "Bundle"
                        : "Full course"}
                    {item.qty > 1 ? ` · ×${item.qty}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    asChild
                    variant="glass"
                    size="sm"
                    onClick={() => null}
                  >
                    <a
                      href={item.notion_master_url || "https://notion.so"}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Notion
                    </a>
                  </Button>
                  <Button
                    variant="subtle"
                    size="sm"
                    onClick={() =>
                      toast.success("Email re-sent", {
                        description:
                          "We re-queued your templates email (mock).",
                      })
                    }
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Re-send
                  </Button>
                  <Button
                    variant="subtle"
                    size="sm"
                    onClick={() =>
                      toast.info("Invoice PDF coming soon", {
                        description: "Wiring the Stripe invoice in Phase 5.",
                      })
                    }
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Invoice
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
