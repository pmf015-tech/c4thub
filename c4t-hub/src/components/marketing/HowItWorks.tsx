import type { LucideIcon } from "lucide-react";
import { BookOpen, Download, Mail } from "lucide-react";

import { SectionHeading } from "@/components/layout/Section";

const STEPS: ReadonlyArray<{
  num: string;
  icon: LucideIcon;
  title: string;
  body: string;
}> = [
  {
    num: "01",
    icon: BookOpen,
    title: "選擇筆記",
    body: "喺 Shop 揀啱你嘅 Core Courses，支援信用卡 / Apple Pay / Google Pay。",
  },
  {
    num: "02",
    icon: Mail,
    title: "查收 Email",
    body: "俾錢後 1 分鐘內，收到帶有 🔒 授權水印嘅獨家 Notion 連結。",
  },
  {
    num: "03",
    icon: Download,
    title: "Duplicate 即用",
    body: "一鍵 Duplicate 到你自己嘅 Notion，隨時隨地開始高效溫習！",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <SectionHeading kicker="3 simple steps" title="點樣領取筆記？🍵" />

      <div className="relative mt-12 grid gap-12 md:grid-cols-3 md:gap-6">
        {/* Dashed connectors (desktop only, behind cards) */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-[42px] hidden border-t-2 border-dashed border-[hsl(var(--accent)/0.4)] md:block"
        />

        {STEPS.map((step) => (
          <div
            key={step.num}
            className="relative flex flex-col items-center gap-4 text-center"
          >
            <div className="card-surface relative flex h-20 w-20 items-center justify-center rounded-2xl bg-paper">
              <step.icon
                className="h-8 w-8 text-[hsl(var(--accent-strong))]"
                strokeWidth={1.75}
              />
              <span className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[hsl(var(--peach))] text-[11px] font-bold text-foreground shadow-[0_4px_10px_-4px_hsl(20_50%_40%/0.4)]">
                {step.num}
              </span>
            </div>

            <h3
              className="text-xl font-semibold text-foreground md:text-2xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {step.title}
            </h3>
            <p className="max-w-[18rem] text-sm leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
