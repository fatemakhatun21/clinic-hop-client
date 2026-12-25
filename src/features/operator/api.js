import { useEffect, useState } from "react";
import { authenticatedFetch } from "@/lib/authenticated-fetch";

export async function request(path, method = "GET", body, signal) {
  const json = body && !(body instanceof FormData);
  const result = await authenticatedFetch("/api/" + path, {
    method, signal, cache: "no-store", headers: json ? { "Content-Type": "application/json" } : {},
    body: json ? JSON.stringify(body) : body,
  });
  if (!result.ok) {
    const messages = {
      400: "Check the submitted fields and try again.",
      401: "Your session ended. Please sign in again.",
      403: "You don’t have access to this action.",
      404: "This record is no longer available.",
      409: path.startsWith("admin/") ? "Conflict. Check eligibility, duplicate names or changed records and refresh."
        : path.startsWith("slots") ? "The slot overlaps another time or is no longer editable."
        : "Check attendance, appointment status and any unissued drafts.",
      413: "The files are too large.",
      429: "Too many attempts. Please try again later.",
    };
    throw Object.assign(new Error(messages[result.status] || "Unable to complete the request. Please try again."), { status: result.status });
  }
  return result.status === 204 ? null : result.json();
}

export function useResource(path) {
  const [result, setResult] = useState({});
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    request(path, "GET", undefined, signal)
      .then(data => { if (!signal.aborted) setResult({ path, version, data }); })
      .catch(error => { if (!signal.aborted) setResult({ path, version, error: error instanceof TypeError ? "Could not load data. Check your connection and retry." : error.message }); });
    return () => controller.abort();
  }, [path, version]);
  const current = result.path === path && result.version === version ? result : {};
  return { ...current, reload: () => setVersion(n => n + 1) };
}
