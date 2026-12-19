import { cn } from "@/lib/utils";

export function Badge({ className, ...props }) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex min-h-6 w-fit items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 text-xs leading-5 font-medium text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}
