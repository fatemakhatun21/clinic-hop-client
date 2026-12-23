import "server-only";
import { directoryPageHref, specialistHref } from "./directory-search";

async function load(path) {
  try {
    const url = new URL("/api/doctors" + path, process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000");
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (response.status === 404) return { status: "missing" };
    if (response.ok) return { status: "ready", ...await response.json() };
  } catch {
    // Keep network and backend details out of public pages.
  }
  return { status: "unavailable" };
}

function normalize(doctor) {
  return {
    ...doctor, profileHref: specialistHref(doctor.id),
    rating: Number.isFinite(doctor.rating) ? Number(doctor.rating.toFixed(1)) : null,
    qualifications: doctor.qualifications ? [doctor.qualifications] : [],
    consultationFee: doctor.feeMinor != null ? "From BDT " + (doctor.feeMinor / 100).toFixed(2) : "",
  };
}

export async function listSpecialists(filters) {
  const path = new URL(directoryPageHref(filters, filters.page), "http://localhost");
  const result = await load(path.search);
  if (result.status === "ready") result.doctors = result.doctors.map(normalize);
  return result;
}

export async function getSpecialist(doctorId) {
  if (!/^[a-f\d]{24}$/i.test(doctorId)) return { status: "missing" };
  const result = await load("/" + doctorId);
  if (result.status === "ready") result.doctor = normalize(result.doctor);
  return result;
}
