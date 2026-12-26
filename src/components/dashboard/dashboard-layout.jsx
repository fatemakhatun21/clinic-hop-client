import Link from "next/link";
import { ChevronDown, ChevronRight, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import "./dashboard.css";

export function DashboardLayout({ title, navigation, current, children }) {
  const links = (
    <nav aria-label={title} className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
      {navigation.map(({ id, href, icon: Icon, label }) => (
        <Link key={id} href={href} aria-current={id === current ? "page" : undefined}
          className={cn("flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium",
            id === current ? "bg-secondary font-semibold text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
          <Icon aria-hidden className="size-[18px] shrink-0" />{label}
          {id === current && <ChevronRight aria-hidden className="ml-auto size-4" />}
        </Link>
      ))}
    </nav>
  );
  return (
    <div className="dashboard page-container grid min-h-[65vh] items-start gap-5 py-5 lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-7 lg:py-8">
      <aside className="min-w-0 rounded-xl border border-border bg-card p-2 shadow-panel lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-auto lg:p-3">
        <div className="hidden lg:block">
          <p className="mx-3 mb-3 border-b border-border pt-2 pb-4 text-xs font-bold tracking-wider text-muted-foreground uppercase">{title}</p>
          {links}
        </div>
        <details key={current} className="group lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none rounded-lg items-center gap-3 px-3 text-sm font-semibold">
            <Menu aria-hidden className="size-5 text-primary" />{title}
            <ChevronDown aria-hidden className="ml-auto size-4 group-open:rotate-180" />
          </summary>
          {links}
        </details>
      </aside>
      <div className="min-w-0 space-y-5 wrap-anywhere">{children}</div>
    </div>
  );
}
