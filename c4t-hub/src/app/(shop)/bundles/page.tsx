import { ComingSoon } from "@/components/layout/ComingSoon";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata = {
  title: "Bundles · C4T Hub",
  description: "Survival Packs — 整 set 玩，慳到 48%。",
};

export default function BundlesPage() {
  return (
    <SiteShell>
      <ComingSoon title="Study Bundles" />
    </SiteShell>
  );
}
