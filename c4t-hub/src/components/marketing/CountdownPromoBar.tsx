"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Kicker } from "@/components/layout/Section";
import type { PromoCode } from "@/lib/promo";

type Remaining = {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function diff(endsAt: number): Remaining {
  const ms = endsAt - Date.now();
  if (ms <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { expired: false, days, hours, minutes, seconds };
}

export function CountdownPromoBar({ promo }: { promo: PromoCode }) {
  const endsAt = React.useMemo(
    () => new Date(promo.ends_at).getTime(),
    [promo.ends_at],
  );

  const [remaining, setRemaining] = React.useState<Remaining>(() =>
    diff(endsAt),
  );

  React.useEffect(() => {
    const id = window.setInterval(() => setRemaining(diff(endsAt)), 1000);
    return () => window.clearInterval(id);
  }, [endsAt]);

  if (remaining.expired) return null;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-8 md:px-8">
      <div className="card-surface flex flex-col items-stretch gap-6 rounded-3xl px-6 py-6 md:flex-row md:items-center md:justify-between md:gap-10 md:px-10 md:py-7">
        <div className="flex flex-col gap-2">
          <Kicker>Limited Time Only</Kicker>
          <h3
            className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            限時早鳥優惠 🕊️
          </h3>
          <p className="text-sm text-muted-foreground">
            Early Bird Discount ending soon — first {promo.max_uses} customers
            only
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 md:gap-3">
          <CountCell value={remaining.days} label="Days" />
          <CountCell value={remaining.hours} label="Hrs" />
          <CountCell value={remaining.minutes} label="Mins" />
          <CountCell value={remaining.seconds} label="Secs" />
        </div>

        <div className="flex flex-col items-center gap-2 md:items-end">
          <span
            className="text-3xl font-bold leading-none text-[hsl(var(--peach))] md:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {promo.percent_off}% OFF
          </span>
          <span className="text-xs text-muted-foreground">
            Code:{" "}
            <code className="rounded bg-[hsl(var(--secondary))] px-1.5 py-0.5 font-mono text-[11px] text-foreground">
              {promo.code}
            </code>
          </span>
          <Link
            href="/shop"
            className="btn-sage mt-1 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2 text-sm font-medium hover:scale-[1.03]"
          >
            Shop Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function CountCell({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex h-16 w-14 flex-col items-center justify-center rounded-xl border border-[hsl(var(--border))] bg-paper md:h-20 md:w-16">
      <span
        className="text-xl font-bold tabular-nums text-foreground md:text-2xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-0.5 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
    </div>
  );
}
