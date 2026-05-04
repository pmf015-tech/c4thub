"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";

import { subscribeToNewsletter } from "@/lib/actions/newsletter";
import { cn } from "@/lib/utils";

type State =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function NewsletterSection() {
  const [state, setState] = React.useState<State>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ kind: "submitting" });
    const formData = new FormData(e.currentTarget);
    const res = await subscribeToNewsletter(formData);
    if (res.ok) {
      setState({ kind: "success", message: res.message });
      e.currentTarget.reset();
    } else {
      setState({ kind: "error", message: res.error });
    }
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 md:px-8 md:pb-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[hsl(var(--accent)/0.55)] px-6 py-14 md:px-16 md:py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <span className="font-accent text-2xl text-foreground/80">
            Free gift inside 🎁
          </span>
          <h2
            className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            想衝 GPA 3.5+？🍵
          </h2>
          <p className="text-base leading-relaxed text-foreground/80 md:text-lg">
            訂閱 Newsletter 即送你{" "}
            <span className="font-semibold underline decoration-[hsl(var(--accent-strong))] underline-offset-4">
              &ldquo;GPA 3.5+ Study Stack PDF&rdquo;
            </span>
            ，仲有最新 CityU 溫習貼士！
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-2 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="your@cityu.edu.hk"
              disabled={state.kind === "submitting"}
              className="flex-1 rounded-full border border-transparent bg-paper px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-[hsl(var(--accent-strong))] focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={state.kind === "submitting"}
              className="btn-peach inline-flex items-center justify-center gap-1.5 rounded-full px-6 py-3.5 text-sm font-medium hover:scale-[1.03] disabled:opacity-60"
            >
              {state.kind === "submitting"
                ? "Sending…"
                : "領取 Free PDF"}{" "}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p
            className={cn(
              "min-h-[1.25rem] text-xs",
              state.kind === "success"
                ? "text-[hsl(var(--accent-strong))]"
                : state.kind === "error"
                  ? "text-[hsl(0_60%_45%)]"
                  : "text-foreground/60",
            )}
            role="status"
          >
            {state.kind === "success"
              ? state.message
              : state.kind === "error"
                ? state.message
                : "We only send useful content. No spam, unsubscribe anytime."}
          </p>
        </div>
      </div>
    </section>
  );
}
