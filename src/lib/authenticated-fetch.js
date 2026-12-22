"use client";

import { apiOrigin } from "./auth-client";

// Keep each bearer token scoped to one request. The HttpOnly session handles renewal.
export async function authenticatedFetch(path, options = {}) {
  const url = new URL(path, apiOrigin);
  if (url.origin !== new URL(apiOrigin).origin || !url.pathname.startsWith("/api/") ||
      url.pathname.startsWith("/api/auth/")) {
    throw new Error("Expected a ClinicHop API path");
  }

  const method = (options.method || "GET").toUpperCase();
  const retryable = method === "GET" || method === "HEAD";
  for (let attempt = 0; ; attempt++) {
    const grant = await fetch(apiOrigin + "/api/auth/token", {
      credentials: "include", cache: "no-store", redirect: "error", signal: options.signal,
    });
    if (!grant.ok) return grant;
    const { token } = await grant.json();
    if (!token) throw new Error("Missing access token");

    const headers = new Headers(options.headers);
    headers.set("Authorization", "Bearer " + token);
    const response = await fetch(url, {
      ...options, method, headers, credentials: "omit", cache: "no-store", redirect: "error",
    });
    if (response.status !== 401 || !retryable || attempt > 0) return response;
  }
}
