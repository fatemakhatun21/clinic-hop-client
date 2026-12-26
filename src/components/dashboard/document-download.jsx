"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authenticatedFetch } from "@/lib/authenticated-fetch";

export function DocumentDownload({ role, id, type, version }) {
  const [busy, setBusy] = useState(false);
  async function download() {
    setBusy(true);
    try {
      const query = version ? "?version=" + version : "";
      const response = await authenticatedFetch(`/api/${role}/appointments/${id}/documents/${type}${query}`);
      if (!response.ok || !response.headers.has("content-disposition") ||
          response.headers.get("content-type")?.split(";")[0] !== "application/pdf") throw new Error();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(await response.blob());
      link.download = `ClinicHop-${type}-${id}${version ? "-v" + version : ""}.pdf`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch {
      toast.error("Document unavailable. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Button type="button" disabled={busy} variant="outline" onClick={download}>
      <Download aria-hidden />{busy ? "Downloading…" : version ? `Download v${version} PDF` : `Download ${type} PDF`}
    </Button>
  );
}
