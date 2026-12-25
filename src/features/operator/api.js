import { useEffect, useState } from "react";
import { toast } from "sonner";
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

export function useResource(path, live = false) {
  const [result, setResult] = useState({});
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timer;
    let loading = false;
    let denied = false;

    async function load() {
      if (loading || denied || signal.aborted) return;
      clearTimeout(timer);
      loading = true;
      try {
        const timeout = AbortSignal.timeout(15000);
        const data = await request(path, "GET", undefined, AbortSignal.any([signal, timeout]));
        if (!signal.aborted) setResult({ path, version, data });
      } catch (error) {
        if (signal.aborted) return;
        denied = error.status === 401 || error.status === 403;
        const message = error instanceof TypeError || error.name === "TimeoutError"
          ? "Could not load data. Check your connection and retry." : error.message;
        // Preserve an open draft during a transient network failure, never after access is revoked.
        setResult(previous => live && !denied && previous.path === path && previous.version === version && previous.data
          ? { ...previous, stale: true } : { path, version, status: error.status, error: message });
      } finally {
        loading = false;
        if (live && !signal.aborted && !denied && !document.hidden) timer = setTimeout(load, 10000);
      }
    }

    function resume() {
      if (document.hidden) clearTimeout(timer);
      else load();
    }
    load();
    if (live) {
      document.addEventListener("visibilitychange", resume);
      window.addEventListener("online", resume);
      window.addEventListener("pageshow", resume);
    }
    return () => {
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("online", resume);
      window.removeEventListener("pageshow", resume);
    };
  }, [path, version, live]);
  const current = result.path === path && result.version === version ? result : {};
  useEffect(() => {
    if (current.stale) toast.warning("Showing the last available data while we reconnect.", { id: "dashboard-sync" });
  }, [current.stale]);
  return { ...current, reload: () => setVersion(n => n + 1) };
}
