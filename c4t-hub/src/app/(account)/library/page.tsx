/**
 * TODO Phase 7: replace localStorage with Supabase Auth + RLS so the
 * library reflects actual purchased templates per user.
 */

import { SiteShell } from "@/components/layout/SiteShell";
import { LibraryClient } from "@/components/account/LibraryClient";

export const metadata = { title: "My Library · C4T Hub" };

export default function LibraryPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-20 md:pt-28">
        <h1
          className="text-4xl font-normal leading-[1.05] text-foreground md:text-6xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          My <em className="not-italic text-muted-foreground">Library.</em>
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          所有你買過嘅 Notion templates 都會喺度 queue 低。
        </p>

        <LibraryClient />
      </div>
    </SiteShell>
  );
}
