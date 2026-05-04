import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium tracking-wide",
  {
    variants: {
      variant: {
        sage: "bg-[hsl(var(--accent)/0.35)] text-[hsl(var(--accent-strong))]",
        peach: "bg-[hsl(var(--peach)/0.85)] text-foreground",
        gold: "bg-[hsl(var(--gold)/0.18)] text-[hsl(var(--gold))]",
        matcha: "bg-[hsl(var(--accent)/0.25)] text-[hsl(var(--accent-strong))]",
        muted:
          "bg-[hsl(var(--muted))] text-muted-foreground border border-[hsl(var(--border))]",
        outline: "border border-[hsl(var(--border))] text-foreground",
      },
    },
    defaultVariants: { variant: "muted" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge = ({ className, variant, ...props }: BadgeProps) => (
  <span className={cn(badgeVariants({ variant }), className)} {...props} />
);
