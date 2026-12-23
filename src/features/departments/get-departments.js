import { departments } from "../specialists/directory-search";

export async function getDepartments() {
  try {
    const response = await fetch(new URL("/api/departments", process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"),
      { cache: "no-store", signal: AbortSignal.timeout(3000) });
    if (response.ok) return (await response.json()).rows;
  } catch {
    // Keep the original directory usable when the API is offline.
  }
  return departments;
}
