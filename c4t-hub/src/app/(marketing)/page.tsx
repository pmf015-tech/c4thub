import { SiteShell } from "@/components/layout/SiteShell";
import { CountdownPromoBar } from "@/components/marketing/CountdownPromoBar";
import { FeaturedProducts } from "@/components/marketing/FeaturedProducts";
import { Hero } from "@/components/marketing/Hero";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { NewsletterSection } from "@/components/marketing/NewsletterSection";
import { ReviewsCarousel } from "@/components/marketing/ReviewsCarousel";
import { TrustStrip } from "@/components/marketing/TrustStrip";
import { getActivePromo } from "@/lib/promo";

export default function MarketingHomePage() {
  const promo = getActivePromo();

  return (
    <SiteShell>
      <Hero />
      <TrustStrip />
      {promo ? <CountdownPromoBar promo={promo} /> : null}
      <FeaturedProducts />
      <HowItWorks />
      <ReviewsCarousel />
      <NewsletterSection />
    </SiteShell>
  );
}
