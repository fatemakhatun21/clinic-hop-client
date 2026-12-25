"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ConsultationSteps } from "@/features/consultations/consultation-steps";

export function HowItWorks() {
  const section = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in-view");
      observer.disconnect();
    }, { threshold: 0.3 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} aria-labelledby="how-it-works-title" className="page-container home-band home-workflow">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="how-it-works-title" className="text-section-title font-semibold">How it works</h2>
          <p className="mt-2 text-muted-foreground">Four steps from finding a doctor to attending a consultation.</p>
        </div>
        <Link href="/how-it-works" className="rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline">
          View the guide
        </Link>
      </div>
      <ConsultationSteps />
    </section>
  );
}
