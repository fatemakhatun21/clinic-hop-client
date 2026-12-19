import Image from "next/image";
import { cn } from "@/lib/utils";

export function ClinicHopLogo({ variant = "wordmark", className }) {
  const iconOnly = variant === "icon";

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
        <span className="text-xl font-semibold tracking-tight text-foreground">
          Clinic<span className="text-primary">Hop</span>
        </span>
      )}
    </span>
  );
}
