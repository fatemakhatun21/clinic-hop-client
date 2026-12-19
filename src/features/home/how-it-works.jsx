import Link from "next/link";
import { ConsultationSteps } from "@/features/consultations/consultation-steps";

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-title" className="page-container home-section">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="how-it-works-title" className="text-section-title font-semibold">How it works</h2>
          <p className="mt-3 text-muted-foreground">Four steps from finding a doctor to attending a consultation.</p>
        </div>
        <Link href="/how-it-works" className="rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline">
          View the guide
        </Link>
      </div>
      <ConsultationSteps />
    </section>
  );
}
