import { ArrowLeft } from "lucide-react";
import { DoctorAvatar } from "@/components/specialists/doctor-avatar";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AppointmentSlots } from "./appointment-slots";
import { DIRECTORY_PATH } from "./directory-search";

export function DoctorProfile({ doctor, slots = [] }) {
  const { name, specialty, profileImage, qualifications = [], experienceYears, clinic, city, rating, consultationFee, verified } = doctor;
  const reviews = Number.isInteger(doctor.reviewCount)
    ? " · " + doctor.reviewCount + (doctor.reviewCount === 1 ? " review" : " reviews") : "";
  const facts = [
    { label: "Experience", value: Number.isFinite(experienceYears) ? `${experienceYears} ${experienceYears === 1 ? "year" : "years"}` : "" },
    { label: "Clinic", value: [clinic, city].filter(Boolean).join(" · ") },
    { label: "Patient rating", value: Number.isFinite(rating) ? `${rating} out of 5${reviews}` : "No ratings yet" },
    { label: "Consultation fee", value: consultationFee },
  ];

  return (
    <div className="page-container py-6 sm:py-9">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href={DIRECTORY_PATH} className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-primary hover:underline">
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to specialists
        </Link>
        <a href="#available-slots" className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover lg:hidden">
          Check availability
        </a>
      </div>
      <div className="mt-4 grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Card className="min-w-0 overflow-hidden wrap-anywhere shadow-panel">
          <div className="-mx-5 -mt-5 flex flex-wrap items-center gap-4 bg-accent p-5 sm:-mx-7 sm:-mt-7 sm:p-7">
            <DoctorAvatar image={profileImage} large />
            <div className="min-w-0 flex-[1_1_14rem]">
              {verified === true && <Badge>Approved demo profile</Badge>}
              <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{name}</h1>
              <p className="mt-1 font-semibold text-primary">{specialty}</p>
            </div>
          </div>
          <p className="mt-4 rounded-lg border-l-4 border-primary bg-background p-3 text-sm leading-relaxed">Approval applies only to this test profile. Qualifications and experience are examples. ClinicHop does not verify medical licences or provide care.</p>
          {doctor.bio && <p className="mt-5 wrap-anywhere text-sm leading-relaxed">{doctor.bio}</p>}
          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            {facts.map(({ label, value }) => (
              <div key={label} className="min-w-0 rounded-lg bg-background p-3 wrap-anywhere">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-medium">{value || "Not listed"}</dd>
              </div>
            ))}
          </dl>
          <section aria-labelledby="qualifications-title" className="mt-6 border-t border-border pt-5">
            <h2 id="qualifications-title" className="font-semibold">Sample qualifications</h2>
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
