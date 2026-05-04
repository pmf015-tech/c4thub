"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, User } from "lucide-react";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Logo } from "@/components/brand/Logo";
import { PUBLIC_NAV_LINKS } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Navbar({ adminBadge = false }: { adminBadge?: boolean }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="relative z-30 w-full bg-background">
      <nav
        className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-5 md:px-8"
        aria-label="Primary"
      >
        <div className="flex shrink-0 items-center">
          <Logo adminBadge={adminBadge} />
        </div>

        <ul className="hidden items-center gap-9 text-sm md:flex">
          {PUBLIC_NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "font-medium transition-colors duration-300",
                  isActive(item.href)
                    ? "text-[hsl(var(--accent-strong))]"
                    : "text-foreground/80 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            aria-label="Search"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition hover:text-foreground sm:inline-flex"
          >
            <Search className="h-4 w-4" strokeWidth={2} />
          </button>

          <Link
            href="/library"
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition hover:text-foreground sm:inline-flex"
          >
            <User className="h-4 w-4" strokeWidth={2} />
          </Link>

          <CartDrawer />

          <Sheet>
            <SheetTrigger
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(var(--secondary))] text-foreground transition hover:bg-[hsl(var(--accent)/0.4)] md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </SheetTrigger>
            <SheetContent className="gap-6 overflow-y-auto bg-paper">
              <nav
                className="mt-10 flex flex-col gap-6 text-left"
                aria-label="Mobile"
              >
                {PUBLIC_NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "text-base font-medium transition-colors duration-300",
                      isActive(item.href)
                        ? "text-[hsl(var(--accent-strong))]"
                        : "text-foreground hover:text-[hsl(var(--accent-strong))]",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/shop"
                  className="btn-sage mt-4 inline-flex w-full justify-center rounded-full px-6 py-3 text-sm font-medium"
                >
                  Shop Templates →
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
      <div className="divider-gold" />
    </header>
  );
}
