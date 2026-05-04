import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";

const AVATARS: ReadonlyArray<{ letter: string; tone: string }> = [
  { letter: "C", tone: "bg-[hsl(var(--accent)/0.7)]" },
  { letter: "M", tone: "bg-[hsl(var(--accent)/0.55)]" },
  { letter: "S", tone: "bg-[hsl(var(--accent)/0.7)]" },
  { letter: "K", tone: "bg-[hsl(var(--accent)/0.55)]" },
];

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-12 pt-10 md:px-8 md:pb-20 md:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        {/* LEFT — copy */}
        <div className="flex flex-col items-start gap-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-paper px-3.5 py-1.5 text-xs text-foreground/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent-strong))]" />
            CityU CB 專屬 · Phase 1 Now Live
          </span>

          <h1
            className="text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            由 Second Lower 追到{" "}
            <em className="not-italic text-[hsl(var(--accent-strong))]">
              <span className="italic">First Hon</span>
            </em>
            <br className="hidden sm:block" /> 嘅 Notion 學習系統 🍵
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            &ldquo;Cheat 4 Top — Smart notes for smart students.&rdquo; 專為
            CityU 學生而設，11 科 CB Core 筆記，11 份 Cheat Sheet，幫你慳返
            80% 溫習時間，直衝 GPA 3.5+。
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="btn-sage inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium hover:scale-[1.03]"
            >
              立即選購 Courses <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/bundles"
              className="btn-outline-ink inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium hover:scale-[1.03]"
            >
              查看 Year 1/2 Bundles
            </Link>
          </div>

          <div className="mt-2 flex items-center gap-4">
            <div className="flex -space-x-2">
              {AVATARS.map((a) => (
                <span
                  key={a.letter}
                  aria-hidden
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-background text-xs font-semibold text-foreground ${a.tone}`}
                >
                  {a.letter}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5">
                <span className="flex items-center gap-0.5 text-[hsl(var(--gold))]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  ))}
                </span>
                <span className="text-sm font-medium text-foreground">
                  4.9 / 5
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                200+ CityU students · CB / IS Faculty
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — photo + floating chips */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[hsl(var(--secondary))] shadow-[0_30px_80px_-30px_hsl(40_25%_30%/0.3)]">
            <Image
              src="https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&w=1200&q=80"
              alt="Notion study system on a desk with coffee, glasses and an open book"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Floating peach badge top-right */}
          <span className="absolute -right-2 top-4 inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--peach))] px-4 py-2 text-sm font-medium text-foreground shadow-[0_8px_20px_-8px_hsl(20_50%_40%/0.35)] md:-right-4 md:top-8">
            <Sparkles className="h-4 w-4" strokeWidth={2} />
            Exam Prep
          </span>

          {/* Floating proven-results card — bottom + horizontal inset only (no top/inline px) */}
          <div className="absolute -bottom-7 left-4 flex flex-col gap-1 rounded-2xl bg-paper px-5 py-3 shadow-[0_18px_36px_-14px_hsl(40_25%_30%/0.4)] md:-bottom-9 md:left-[28%]">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[hsl(var(--accent-strong))]">
              <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent-strong))]" />
              Proven Results
            </span>
            <span
              className="text-base font-semibold text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              90%+ users → GPA +0.3 🍵
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
