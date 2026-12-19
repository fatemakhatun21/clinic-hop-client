import { AiAssistantIntro } from "@/features/home/ai-assistant-intro";
import { BrowseDepartments } from "@/features/home/browse-departments";
import { ConsultationCta } from "@/features/home/consultation-cta";
import { FeaturedSpecialists } from "@/features/home/featured-specialists";
import { HomeHero } from "@/features/home/home-hero";
import { HowItWorks } from "@/features/home/how-it-works";
import { TrustAndFeedback } from "@/features/home/trust-and-feedback";
import { WhyClinicHop } from "@/features/home/why-clinichop";

export default function Home() {
  return (
    <>
      <HomeHero />
      <FeaturedSpecialists />
      <BrowseDepartments />
      <HowItWorks />
      <TrustAndFeedback />
      <WhyClinicHop />
      <AiAssistantIntro />
      <ConsultationCta />
    </>
  );
}
