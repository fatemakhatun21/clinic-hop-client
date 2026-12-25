import { MapPin, Stethoscope } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DoctorCard({ doctor, locale = "en" }) {
  const bn = locale === "bn";
  const { name, specialty, clinic, city, rating, verified, profileHref } = doctor;
  const location = [clinic, city].filter(Boolean).join(" · ");

  return (
    <Card className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="grid size-11 place-items-center rounded-lg bg-accent text-accent-foreground">
          <Stethoscope aria-hidden="true" className="size-5" />
        </span>
        {verified === true && <Badge>{bn ? "যাচাইকৃত বিশেষজ্ঞ" : "Verified specialist"}</Badge>}
      </div>
      <div className="min-w-0 wrap-break-word">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{specialty}</p>
        {location && (
          <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {location}
          </p>
        )}
        {doctor.consultationFee && <p className="mt-3 text-sm font-medium">{doctor.consultationFee}</p>}
        {Number.isFinite(rating) && <p className="mt-3 text-sm font-medium">{bn ? "রোগীদের রেটিং " + rating + "/5" : "Patient rating " + rating + " out of 5"}</p>}
      </div>
      {profileHref && (
        <Link href={profileHref} data-slot="button" className={cn(buttonVariants({ variant: "outline", className: "mt-auto self-start" }))}>
          {bn ? "প্রোফাইল দেখুন" : "View profile"}<span className="sr-only"> for {name}</span>
        </Link>
      )}
    </Card>
  );
}
