import type { LucideIcon } from "lucide-react";
import { ShieldCheck, Sparkles, Star, Zap } from "lucide-react";

const ITEMS: ReadonlyArray<{
  icon: LucideIcon;
  label: string;
}> = [
  { icon: ShieldCheck, label: "Secure Stripe Checkout" },
  { icon: Zap, label: "Instant Notion Delivery" },
  { icon: Sparkles, label: "7-Day Satisfaction Guarantee" },
  { icon: Star, label: "4.9/5 from 200+ Students" },
];

export function TrustStrip() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-[hsl(var(--border)/0.6)] py-4 text-sm text-foreground/80">
        {ITEMS.map(({ icon: Icon, label }) => (
          <span key={label} className="inline-flex items-center gap-2">
            <Icon
              className="h-4 w-4 text-[hsl(var(--accent-strong))]"
              strokeWidth={2}
            />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
