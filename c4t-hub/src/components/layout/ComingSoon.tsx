export function ComingSoon({
  title,
  emoji = "🍵",
  message = "Coming soon with matcha",
}: {
  title: string;
  emoji?: string;
  message?: string;
}) {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center gap-6 px-4 py-32 text-center md:py-40">
      <span aria-hidden className="text-5xl">
        {emoji}
      </span>
      <h1
        className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h1>
      <p className="font-accent text-2xl text-muted-foreground">{message}</p>
    </section>
  );
}
