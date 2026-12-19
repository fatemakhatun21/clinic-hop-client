export function PublicPageIntro({ title, description }) {
  return (
    <header className="border-b border-border bg-secondary">
      <div className="page-container py-10 sm:py-14">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-[58ch] leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      </div>
    </header>
  );
}
