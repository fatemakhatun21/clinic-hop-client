"use client";

import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function AuthForm({ form, submitLabel, unavailableMessage, authenticate, children }) {
  const router = useRouter();
  const {
    handleSubmit,
    formState: { isReady, isSubmitting },
  } = form;

  async function submit(values) {
    if (!authenticate) return toast.info(unavailableMessage);
    const id = toast.loading(values.photo ? "Creating your account…" : "Signing you in…");
    try {
      const { error } = await authenticate(values);
      if (error) {
        if (error.code === "PHOTO_UPLOAD_FAILED") {
          toast.error("Check your profile photo and retry.", { id });
          return;
        }
        const message = error.code?.startsWith("USER_ALREADY_EXISTS")
          ? "This email is already registered. Try signing in."
          : error.status === 401 ? "Incorrect email or password."
          : error.status === 429 ? "Too many attempts. Try again later."
          : "Could not sign in. Check your details and try again.";
        toast.error(message, { id });
        return;
      }
      toast.success("You’re signed in.", { id });
      router.replace("/");
    } catch {
      toast.error("Could not reach ClinicHop. Please try again.", { id });
    }
  }

  return (
    <form
      className="mt-6"
      method="post"
      noValidate
      aria-labelledby="auth-title"
      aria-busy={isSubmitting}
      onSubmit={handleSubmit(submit, (errors) => toast.error(Object.values(errors)[0]?.message))}
    >
      <fieldset disabled={!isReady || isSubmitting} className="min-w-0 space-y-5">
        {children}
        <Button type="submit" disabled={!isReady || isSubmitting} className="w-full">
          {isSubmitting && <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />}
          {isSubmitting ? "Please wait…" : submitLabel}
        </Button>
      </fieldset>
    </form>
  );
}
