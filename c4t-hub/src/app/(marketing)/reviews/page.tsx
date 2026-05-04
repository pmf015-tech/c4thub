import { ComingSoon } from "@/components/layout/ComingSoon";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata = {
  title: "Reviews · C4T Hub",
  description: "200+ CityU students · Average 4.9 / 5",
};

export default function ReviewsPage() {
  return (
    <SiteShell>
      <ComingSoon title="Student Reviews" />
    </SiteShell>
  );
}
