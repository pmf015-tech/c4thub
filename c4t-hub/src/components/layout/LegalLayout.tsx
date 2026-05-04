import type { ReactNode } from "react";

export function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-20 md:pt-28">
      <h1
        className="text-4xl font-normal leading-[1.05] text-foreground md:text-5xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h1>
      <article className="prose prose-invert mt-10 flex flex-col gap-5 text-base leading-relaxed text-muted-foreground [&>h2]:mt-6 [&>h2]:font-[var(--font-display)] [&>h2]:text-xl [&>h2]:text-foreground [&_a]:text-[hsl(var(--accent))] [&_a:hover]:text-foreground">
        {children}
      </article>
    </div>
  );
}
