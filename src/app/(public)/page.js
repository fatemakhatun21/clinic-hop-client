import "@/features/home/sections.css";
import { Suspense } from "react";
import { listSpecialists } from "@/features/specialists/specialist-data";
import { AiAssistantIntro } from "@/features/home/ai-assistant-intro";
import { BrowseDepartments } from "@/features/home/browse-departments";
import { ConsultationCta } from "@/features/home/consultation-cta";
import { FeaturedSpecialists } from "@/features/home/featured-specialists";
import { HomeHero } from "@/features/home/home-hero";
import { HowItWorks } from "@/features/home/how-it-works";
import { TrustAndFeedback } from "@/features/home/trust-and-feedback";
import { WhyClinicHop } from "@/features/home/why-clinichop";

async function Featured() {
  const result = await listSpecialists({ sort: "rating-desc", page: 1 });
  return <FeaturedSpecialists error={result.status !== "ready"}
    doctors={result.doctors?.filter(doctor => doctor.reviewCount > 0).slice(0, 6)} />;
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <BrowseDepartments />
      <Suspense fallback={<FeaturedSpecialists isLoading />}><Featured /></Suspense>
      <HowItWorks />
      <Suspense fallback={null}><TrustAndFeedback /></Suspense>
      <WhyClinicHop />
      <AiAssistantIntro />
      <ConsultationCta />
    </>
  );
}
