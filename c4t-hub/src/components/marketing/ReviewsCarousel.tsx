"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

import { SectionHeading } from "@/components/layout/Section";
import { REVIEWS, type Review } from "@/lib/reviews";
import { cn } from "@/lib/utils";

export function ReviewsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });
  const [selected, setSelected] = React.useState(0);

  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <SectionHeading
        kicker="Real students · Real results"
        title="Student Reviews ⭐"
        description="200+ CityU students · Average 4.9 / 5"
      />

      <div className="relative mx-auto mt-8 max-w-3xl">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {REVIEWS.map((r) => (
              <div
                key={r.id}
                className="min-w-0 flex-[0_0_100%] px-2"
              >
                <ReviewCard review={r} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => emblaApi?.scrollPrev()}
            className="card-surface inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition hover:bg-[hsl(var(--secondary))]"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2} />
          </button>

          <div className="flex items-center gap-1.5">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => emblaApi?.scrollTo(i)}
                aria-label={`Go to review ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === selected
                    ? "w-8 bg-[hsl(var(--accent-strong))]"
                    : "w-2 bg-[hsl(var(--border))]",
                )}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next review"
            onClick={() => emblaApi?.scrollNext()}
            className="card-surface inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition hover:bg-[hsl(var(--secondary))]"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="card-surface flex flex-col gap-5 rounded-3xl p-8 md:p-10">
      <div className="flex items-center gap-1 text-[hsl(var(--gold))]">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4"
            fill="currentColor"
            strokeWidth={0}
          />
        ))}
      </div>

      <p className="text-center text-base italic leading-relaxed text-foreground/85 md:text-lg">
        &ldquo;{review.quote}&rdquo;
      </p>

      <div className="flex flex-col items-center gap-1">
        <p className="text-base font-semibold text-foreground">{review.name}</p>
        <p className="text-xs text-muted-foreground">{review.course}</p>
      </div>
    </article>
  );
}
