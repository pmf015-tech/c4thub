import { Mail } from "lucide-react";

import { InstagramIcon } from "@/components/brand/SocialIcons";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactForm } from "@/components/marketing/ContactForm";

export const metadata = {
  title: "Reach Us · C4T Hub",
  description: "有問題？24 小時內回覆。",
};

export default function ReachUsPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-20 md:pt-28">
        <h1
          className="text-4xl font-normal leading-[1.05] text-foreground md:text-6xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Reach <em className="not-italic text-muted-foreground">Us.</em>
        </h1>
        <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
          有問題 / feedback / partnership？Drop 低一條 message，24 小時內覆你。
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <ContactForm />

          <aside className="flex flex-col gap-4">
            <a
              href="mailto:hello@c4thub.com"
              className="liquid-glass flex items-center gap-4 rounded-2xl p-5 transition hover:scale-[1.01]"
            >
              <Mail className="h-5 w-5 text-[hsl(var(--accent))]" />
              <div>
                <p className="text-sm text-foreground">Email</p>
                <p className="text-xs text-muted-foreground">
                  hello@c4thub.com
                </p>
              </div>
            </a>

            <a
              href="https://instagram.com/c4thub_official"
              target="_blank"
              rel="noreferrer"
              className="liquid-glass flex items-center gap-4 rounded-2xl p-5 transition hover:scale-[1.01]"
            >
              <InstagramIcon className="h-5 w-5 text-[hsl(var(--accent))]" />
              <div>
                <p className="text-sm text-foreground">Instagram</p>
                <p className="text-xs text-muted-foreground">
                  @c4thub_official
                </p>
              </div>
            </a>

            <div className="liquid-glass rounded-2xl p-5">
              <p className="text-sm text-foreground">
                Usually within 24 hours.
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Office hours: Mon–Fri, 10:00–20:00 HKT.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </SiteShell>
  );
}
