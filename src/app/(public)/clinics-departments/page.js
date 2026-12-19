import { PublicPageIntro } from "@/components/layout/public-page-intro";
import { DepartmentDirectory } from "@/features/departments/department-directory";

export const metadata = { title: "Clinics & Departments" };

export default function Page() {
  return (
    <>
      <PublicPageIntro title="Clinics & departments" description="Explore six medical departments and use a specialty to narrow your search." />
      <DepartmentDirectory />
    </>
  );
}
