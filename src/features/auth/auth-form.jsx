"use client";

import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AuthForm({ form, submitLabel, unavailableMessage, onValidDraft, children }) {
  const {
    handleSubmit,
    formState: { isReady, isSubmitting, isSubmitSuccessful },
  } = form;

  function handleValidatedFields(values) {
    return onValidDraft?.(values);
  }

  return (
    <div className="mt-6">
      <p id="auth-form-help" className="mb-4 text-sm leading-relaxed text-muted-foreground">
        Account services are coming later. Use sample values to check the form.
      </p>
      <form
        method="post"
        noValidate
        aria-labelledby="auth-title"
        aria-describedby="auth-form-help"
        aria-busy={isSubmitting}
        onSubmit={handleSubmit(handleValidatedFields)}
      >
        <fieldset disabled={!isReady} className="min-w-0 space-y-4">
          {children}
          <Button type="submit" disabled={!isReady || isSubmitting} className="w-full">
            {isSubmitting && <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />}
            {isSubmitting ? "Checking form…" : submitLabel}
          </Button>
        </fieldset>
      </form>
      <div role="status">
        {isSubmitSuccessful && (
          <p className="mt-3 rounded-md border border-border bg-secondary p-3 text-sm text-foreground">
            {unavailableMessage}
          </p>
        )}
      </div>
    </div>
  );
}
