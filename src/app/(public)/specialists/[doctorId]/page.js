import { notFound } from "next/navigation";
import { DoctorProfile } from "@/features/specialists/doctor-profile";
import { ProfileUnavailable } from "@/features/specialists/profile-unavailable";
import { getSpecialist } from "@/features/specialists/specialist-data";

export const metadata = { title: "Specialist profile" };

export default async function Page({ params }) {
  const { doctorId } = await params;
  const profile = await getSpecialist(doctorId);

  if (profile.status === "missing") notFound();
  if (profile.status === "unavailable") return <ProfileUnavailable />;

  return <DoctorProfile doctor={profile.doctor} slots={profile.slots} />;
}
