import { PublicPageIntro } from "@/components/layout/public-page-intro";
import { buttonVariants } from "@/components/ui/button";
import { DIRECTORY_PATH } from "./directory-search";
import Link from "next/link";

export function ProfileUnavailable({ missing = false }) {
  return (
    <>
      <PublicPageIntro
        title={missing ? "Specialist not found" : "Specialist profile unavailable"}
        description={missing ? "This profile link may have changed. You can return to the directory to look for other specialists." : "Profile details and appointment availability will appear when the specialist directory is connected."}
      />
      <div className="page-container py-8">
        <Link href={DIRECTORY_PATH} data-slot="button" className={buttonVariants()}>Back to specialists</Link>
      </div>
    </>
  );
}
