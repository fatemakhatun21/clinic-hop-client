import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function RoutePlaceholder({ title, children, details }) {
  return (
    <section className="page-container py-14 sm:py-20" aria-labelledby="page-title">
      <Badge>Coming soon</Badge>
      <h1 id="page-title" className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-[48ch] leading-relaxed text-muted-foreground">
        {children}
      </p>
      {details}
      <Link
        href="/"
        data-slot="button"
        className={cn(buttonVariants({ variant: "outline", className: "mt-6" }))}
      >
        Back to Home
      </Link>
    </section>
  );
}
