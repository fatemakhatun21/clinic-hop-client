import { ArrowLeft, Stethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AppointmentSlots } from "./appointment-slots";
import { DIRECTORY_PATH } from "./directory-search";

export function DoctorProfile({ doctor, slots = [] }) {
  const { name, specialty, profileImage, qualifications = [], experienceYears, clinic, city, rating, consultationFee, verified } = doctor;
  const facts = [
    { label: "Experience", value: Number.isFinite(experienceYears) ? `${experienceYears} ${experienceYears === 1 ? "year" : "years"}` : "" },
    { label: "Clinic", value: [clinic, city].filter(Boolean).join(" · ") },
    { label: "Patient rating", value: Number.isFinite(rating) ? `${rating} out of 5` : "" },
    { label: "Consultation fee", value: consultationFee },
  ];

  return (
    <div className="page-container home-section">
      <Link href={DIRECTORY_PATH} className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary hover:underline">
        <ArrowLeft aria-hidden="true" className="size-4" /> Back to specialists
      </Link>
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Card className="min-w-0 overflow-hidden shadow-panel">
          <div className="-mx-5 -mt-5 flex flex-wrap items-center gap-4 bg-linear-to-br from-secondary to-card p-5 sm:-mx-7 sm:-mt-7 sm:p-7">
            {profileImage ? (
              <Image src={profileImage} alt="" width={96} height={96} unoptimized className="size-24 shrink-0 rounded-lg object-cover" />
            ) : (
              <span className="grid size-20 shrink-0 place-items-center rounded-3xl bg-primary text-primary-foreground">
                <Stethoscope aria-hidden="true" className="size-8" />
              </span>
            )}
            <div className="min-w-0 wrap-break-word">
              {verified === true && <Badge>Verified specialist</Badge>}
              <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{name}</h1>
              <p className="mt-1 font-semibold text-primary">{specialty}</p>
            </div>
          </div>
          {doctor.bio && <p className="mt-5 wrap-anywhere text-sm leading-relaxed">{doctor.bio}</p>}
          <dl className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
            {facts.map(({ label, value }) => (
              <div key={label} className="min-w-0 rounded-xl bg-background p-4 wrap-anywhere">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-medium">{value || "Not listed"}</dd>
              </div>
            ))}
          </dl>
          <section aria-labelledby="qualifications-title" className="mt-6 border-t border-border pt-5">
            <h2 id="qualifications-title" className="font-semibold">Qualifications</h2>
            {qualifications.length ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {qualifications.map((qualification) => <li key={qualification}>{qualification}</li>)}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">Qualifications are not listed.</p>
            )}
          </section>
        </Card>
        <AppointmentSlots slots={slots} />
      </div>
    </div>
  );
}
