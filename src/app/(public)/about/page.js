import { HeartPulse } from "lucide-react";
import { PublicPageIntro } from "@/components/layout/public-page-intro";
import { AboutClinicHop } from "@/features/about/about-clinichop";

export const metadata = { title: "About ClinicHop" };

export default function Page() {
  return (
    <>
      <PublicPageIntro icon={HeartPulse} category="Our purpose" title="About ClinicHop" description="An educational project exploring specialist search, booking and simulated consultations in Bangladesh." />
      <AboutClinicHop />
    </>
  );
}
