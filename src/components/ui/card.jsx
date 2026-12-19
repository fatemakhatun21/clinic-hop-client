import { cn } from "@/lib/utils";

export function Card({ className, ...props }) {
  return (
    <div
      data-slot="card"
      className={cn(
        "rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-7",
        className,
      )}
      {...props}
    />
  );
}
