import { Stethoscope } from "lucide-react";
import "./public-pages.css";

export function PublicPageIntro({ title, description, icon: Icon = Stethoscope, category = "Specialist directory" }) {
  return (
    <header className="public-intro">
      <div className="page-container flex items-center justify-between gap-8 py-9 sm:py-12">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
            <Icon aria-hidden className="size-4" />{category}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-[58ch] leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
        </div>
        <div aria-hidden className="page-emblem hidden shrink-0 place-items-center md:grid">
          <Icon className="size-20 rounded-3xl border border-primary/20 bg-card/90 p-5 text-primary shadow-panel" strokeWidth={1.6} />
        </div>
      </div>
    </header>
  );
}
