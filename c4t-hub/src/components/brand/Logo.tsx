import Image from "next/image";
import Link from "next/link";

import logo from "@/public/c4t-hub-logo.png";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
  adminBadge,
  /** `false` when parent is `<Link>` (avoids nested anchors). */
  asLink = true,
}: {
  className?: string;
  href?: string;
  adminBadge?: boolean;
  asLink?: boolean;
}) {
  const shellClass = cn(
    "group inline-flex shrink-0 items-center gap-2.5 text-foreground",
    className,
  );

  const inner = (
    <>
      <span className="relative shrink-0 transition-transform duration-300 group-hover:scale-105">
        <Image
          src={logo}
          alt="C4T Hub"
          priority
          draggable={false}
          className="h-10 w-auto max-w-[min(100%,12rem)] object-contain object-left"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className="text-xl font-semibold tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          C4T Hub
        </span>
        <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Cheat 4 Top
        </span>
      </span>
      {adminBadge ? (
        <span className="ml-1 rounded-full border border-[hsl(var(--gold)/0.5)] bg-[hsl(var(--gold)/0.12)] px-2 py-0.5 text-[10px] uppercase tracking-widest text-[hsl(var(--gold))]">
          Admin
        </span>
      ) : null}
    </>
  );

  if (!asLink) {
    return <span className={shellClass}>{inner}</span>;
  }

  return (
    <Link href={href} className={shellClass}>
      {inner}
    </Link>
  );
}
