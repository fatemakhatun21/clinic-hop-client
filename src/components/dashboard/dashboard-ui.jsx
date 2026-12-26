import Link from "next/link";
import { ArrowUpRight, Inbox } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function PageHeading({ title, description, children }) {
  return <header className="flex flex-wrap items-center justify-between gap-3">
    <div className="min-w-0">
      <h1 className="text-2xl font-bold tracking-tight sm:text-[1.75rem]">{title}</h1>
      {description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>}
    </div>
    {children}
  </header>;
}

export function ActionLink({ href, children }) {
  return <Link href={href} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">
    {children}<ArrowUpRight aria-hidden className="size-4" />
  </Link>;
}

export function Metric({ icon: Icon, label, children, hint }) {
  return <Card className="flex items-center gap-3 p-4 sm:flex-col sm:items-start sm:gap-3 sm:p-5">
    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
        <Icon aria-hidden className="size-[18px]" />
      </span>{label}
    </div>
    <div className="ml-auto min-w-0 text-right sm:ml-0 sm:text-left">
      <div className="font-heading text-xl font-bold tracking-tight tabular-nums sm:text-2xl">{typeof children === "number" ? children.toLocaleString("en-US") : children}</div>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  </Card>;
}

export function Breakdown({ title, items, caption, empty }) {
  const max = Math.max(1, ...items.map(item => item.count));
  return <Card className="space-y-4">
    <h2 className="text-lg font-semibold">{title}</h2>
    {!items.length && <EmptyState>{empty}</EmptyState>}
    <ul className="space-y-4">
      {items.map(({ label, count }) => <li key={label}>
        <div className="mb-2 flex justify-between gap-3 text-sm"><span>{label}</span><strong className="tabular-nums">{count}</strong></div>
        <div aria-hidden className="h-2 rounded-full bg-secondary"><div className="h-full rounded-full bg-primary" style={{ width: count / max * 100 + "%" }} /></div>
      </li>)}
    </ul>
    <p className="text-xs text-muted-foreground">{caption}</p>
  </Card>;
}

export function Status({ value, children }) {
  const tone = ["pending", "held", "unpaid"].includes(value) ? "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200"
    : ["confirmed", "in_progress", "booked"].includes(value) ? "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200"
    : ["failed", "suspended", "rejected"].includes(value) ? "bg-destructive/10 text-destructive"
    : ["cancelled", "expired", "refunded"].includes(value) ? "bg-background text-muted-foreground" : "bg-secondary text-primary";
  return <Badge className={tone + " capitalize"}>{children ?? value.replaceAll("_", " ")}</Badge>;
}

export function EmptyState({ children }) {
  return <div className="flex flex-col items-center gap-2 py-6 text-center text-sm text-muted-foreground">
    <Inbox aria-hidden className="size-6 text-primary" />{children}
  </div>;
}
