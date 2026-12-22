import { createAuthClient } from "better-auth/react";

export const apiOrigin = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000").replace(/\/$/, "");

export const authClient = createAuthClient({
  baseURL: apiOrigin,
  fetchOptions: { credentials: "include" },
});
