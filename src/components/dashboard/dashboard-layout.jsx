import Link from "next/link";
import { cn } from "@/lib/utils";

export function DashboardLayout({ title, navigation, current, children }) {
  return (
    <div className="bg-muted/40">
      <div className="page-container grid min-h-[65vh] items-start gap-6 py-6 md:grid-cols-[14rem_minmax(0,1fr)] md:py-10 lg:gap-10">
        <aside className="min-w-0 rounded-xl border border-border bg-card p-2 md:sticky md:top-24 md:p-4">
          <h2 className="hidden px-3 pb-4 pt-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground md:block">{title}</h2>
          <nav aria-label={title} className="grid grid-cols-2 gap-1 md:grid-cols-1">
            {navigation.map(({ id, href, icon: Icon, label }) => (
              <Link key={id} href={href} aria-current={id === current ? "page" : undefined}
                className={cn("flex min-h-11 items-center gap-2 rounded-lg px-2 py-2 text-xs font-medium sm:px-3 sm:text-sm",
                  id === current ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
                <Icon aria-hidden className="size-4 shrink-0" />{label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 space-y-6">{children}</div>
      </div>
    </div>
  );
}
