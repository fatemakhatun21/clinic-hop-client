import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function AuthPanel({ title, description, children, wide = false }) {
  return (
    <Card
      className={cn("mx-auto w-full p-5 shadow-panel sm:p-9", wide ? "max-w-[39rem]" : "max-w-md")}
    >
      <h1 id="auth-title" className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {children}
    </Card>
  );
}
