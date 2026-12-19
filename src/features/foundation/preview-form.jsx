"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function PreviewForm() {
  function showPreview(event) {
    event.preventDefault();
    const specialty = new FormData(event.currentTarget).get("specialty").trim();

    if (!specialty) {
      toast.error("Enter a sample specialty first.", { id: "foundation-preview" });
      return;
    }

    toast.success("Sample specialty selected", {
      id: "foundation-preview",
      description: specialty,
    });
  }

  return (
    <form onSubmit={showPreview} aria-describedby="preview-help">
      <label htmlFor="sample-specialty" className="mb-2 block text-sm font-medium">
        Sample specialty
      </label>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <Input
          id="sample-specialty"
          name="specialty"
          placeholder="e.g. General Medicine"
          autoComplete="off"
          maxLength={60}
          required
        />
        <Button type="submit" variant="outline">
          Show sample toast
        </Button>
      </div>
    </form>
  );
}
