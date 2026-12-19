import "server-only";

// Replace these adapters when the public directory and profile endpoints are available.
// A ready directory response supplies { status: "ready", doctors, total, page }.
export async function listSpecialists({ page }) {
  return { status: "unavailable", doctors: [], total: 0, page };
}

// A ready profile response supplies { status: "ready", doctor, slots }.
export async function getSpecialist(doctorId) {
  if (!/^[a-z\d_-]{1,128}$/i.test(doctorId)) return { status: "missing" };
  return { status: "unavailable" };
}
