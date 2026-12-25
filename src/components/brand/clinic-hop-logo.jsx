import Image from "next/image";
import { cn } from "@/lib/utils";

export function ClinicHopLogo({
  variant = "wordmark",
  tone = "default",
  className,
}) {
  const iconOnly = variant === "icon";
  const inverse = tone === "inverse";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/brand/mark.svg"
        alt={iconOnly ? "ClinicHop" : ""}
        width={36}
        height={36}
        className="shrink-0"
        unoptimized
      />
      {!iconOnly && (
        <span className={cn("font-heading text-xl font-extrabold tracking-tight", inverse ? "text-footer-foreground" : "text-foreground")}>
          Clinic<span className={inverse ? "text-footer-accent" : "text-primary"}>Hop</span>
        </span>
      )}
    </span>
  );
}
