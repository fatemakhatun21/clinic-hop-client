import { HeartPulse } from "lucide-react";
import { PublicPageIntro } from "@/components/layout/public-page-intro";
import { AboutClinicHop } from "@/features/about/about-clinichop";

export const metadata = { title: "About ClinicHop" };

export default function Page() {
  return (
    <>
      <PublicPageIntro icon={HeartPulse} category="Our purpose" title="About ClinicHop" description="An appointment platform for finding specialist care and planning an online or in-person visit." />
      <AboutClinicHop />
    </>
  );
}
