export type NavLink = { href: string; label: string };

export const PUBLIC_NAV_LINKS: readonly NavLink[] = [
  { href: "/shop", label: "Shop" },
  { href: "/bundles", label: "Bundles" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
];

export const FOOTER_SHOP_LINKS: readonly NavLink[] = [
  { href: "/shop", label: "All Courses" },
  { href: "/bundles", label: "Study Bundles" },
  { href: "/shop?year=1", label: "CB Year 1 Core" },
  { href: "/shop?year=2", label: "CB Year 2 Core" },
];

export const FOOTER_COMPANY_LINKS: readonly NavLink[] = [
  { href: "/about", label: "Our Story" },
  { href: "/blog", label: "Study Tips Blog" },
  { href: "/reviews", label: "Testimonials" },
];

export const FOOTER_HELP_LINKS: readonly NavLink[] = [
  { href: "/faq", label: "FAQ" },
  { href: "/reach-us", label: "Contact Us" },
  { href: "/legal/terms", label: "Terms of Service" },
  { href: "/legal/privacy", label: "Privacy Policy" },
];
