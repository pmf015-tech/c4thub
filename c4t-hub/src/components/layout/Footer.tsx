import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ExternalLink,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";

import { Logo } from "@/components/brand/Logo";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_HELP_LINKS,
  FOOTER_SHOP_LINKS,
  type NavLink,
} from "@/lib/nav";

const TRUST_BADGES: ReadonlyArray<{
  icon: LucideIcon;
  label: string;
}> = [
  { icon: ShieldCheck, label: "Secure Stripe Checkout" },
  { icon: Zap, label: "Instant Notion Delivery" },
  { icon: Sparkles, label: "7-Day Guarantee" },
  { icon: Star, label: "4.9/5 from 200+ Students" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 w-full bg-background">
      <div className="divider-gold" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Smart Notion study templates for CityU College of Business
            students. Built by someone who knows the climb from Second Lower to
            First Hon.
          </p>
          <p className="font-accent text-base text-[hsl(var(--accent-strong))]">
            &ldquo;Cheat 4 Top — Smart notes for smart students.&rdquo;
          </p>
          <div className="mt-2 flex flex-col gap-2">
            <a
              href="https://instagram.com/c4thub_official"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4" />
              @c4thub_official
            </a>
            <a
              href="mailto:hello@c4thub.com"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              hello@c4thub.com
            </a>
          </div>
        </div>

        <FooterColumn title="Shop" links={FOOTER_SHOP_LINKS} />
        <FooterColumn title="Company" links={FOOTER_COMPANY_LINKS} />
        <FooterColumn title="Help" links={FOOTER_HELP_LINKS} />
      </div>

      <div className="border-t border-[hsl(var(--border)/0.6)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-6 text-sm text-muted-foreground md:px-8">
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-2">
              <Icon className="h-4 w-4 text-[hsl(var(--accent-strong))]" />
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-[hsl(var(--border)/0.6)]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row md:items-center md:px-8">
          <span>© 2026 C4T Hub. Made with 🍵 in Hong Kong.</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            CityU · Kowloon Tong, Hong Kong
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly NavLink[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3
        className="text-base font-semibold text-foreground"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-muted-foreground transition hover:text-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
