import { ComingSoon } from "@/components/layout/ComingSoon";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata = {
  title: "About · C4T Hub",
  description: "From GPA rock-bottom to Dean's List — the C4T Hub story.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <ComingSoon title="Our Story" />
    </SiteShell>
  );
}
