import * as React from "react";
import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function Kicker({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={cn("kicker", className)}>{children}</span>;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
  action,
  className,
}: {
  kicker?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  action?: React.ReactNode;
  className?: string;
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-3 md:mb-14",
        align === "left"
          ? "items-start"
          : "items-center",
        className,
      )}
    >
      <div className={cn("flex w-full flex-col gap-3", alignClass)}>
        {kicker ? <Kicker>{kicker}</Kicker> : null}
        <div
          className={cn(
            "flex w-full flex-col gap-3 md:flex-row md:items-end md:justify-between",
            align === "left" ? "" : "md:flex-col md:items-center",
          )}
        >
          <h2
            className={cn(
              "text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl",
              align === "center" ? "text-center" : "text-left",
            )}
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}
          </h2>
          {action ? (
            <div className="shrink-0 text-sm text-muted-foreground">
              {action}
            </div>
          ) : null}
        </div>
        {description ? (
          <p
            className={cn(
              "max-w-2xl text-base leading-relaxed text-muted-foreground",
              align === "center" ? "mx-auto text-center" : "text-left",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
