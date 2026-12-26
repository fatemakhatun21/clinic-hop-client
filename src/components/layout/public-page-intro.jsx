import { Stethoscope } from "lucide-react";
import "./public-pages.css";

export function PublicPageIntro({ title, description, icon: Icon = Stethoscope, category = "Specialist directory" }) {
  return (
    <header className="public-intro">
      <div className="page-container flex items-center justify-between gap-6 py-7 sm:py-9">
        <div className="min-w-0 wrap-anywhere">
          <p className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
            <Icon aria-hidden className="size-4" />{category}
          </p>
          <h1 className="text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.625rem]">{title}</h1>
          <p className="mt-2 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">{description}</p>
        </div>
        <div aria-hidden className="page-emblem hidden shrink-0 place-items-center md:grid">
          <Icon className="size-16 rounded-2xl border border-primary/20 bg-card/90 p-4 text-primary shadow-panel" strokeWidth={1.6} />
        </div>
      </div>
    </header>
  );
}
