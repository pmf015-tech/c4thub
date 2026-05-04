import * as React from "react";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

type SiteShellProps = {
  children: React.ReactNode;
  adminBadge?: boolean;
  hideFooter?: boolean;
  className?: string;
};

export function SiteShell({
  children,
  adminBadge = false,
  hideFooter = false,
  className,
}: SiteShellProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col bg-background",
        className,
      )}
    >
      <Navbar adminBadge={adminBadge} />
      <main className="flex-1">{children}</main>
      {hideFooter ? null : <Footer />}
    </div>
  );
}
