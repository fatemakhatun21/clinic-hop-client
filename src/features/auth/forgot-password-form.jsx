"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { AuthField } from "./auth-field";
import { AuthForm } from "./auth-form";
import { validateEmail } from "./auth-validation";

export function ForgotPasswordForm() {
  const form = useForm({ defaultValues: { email: "" } });
  const { register, formState: { errors } } = form;

  return (
    <>
      <AuthForm
        form={form}
        submitLabel="Request reset"
        unavailableMessage="Password reset emails are currently unavailable."
      >
        <AuthField
          id="reset-email"
          label="Email"
          type="email"
          autoComplete="email"
          registration={register("email", { validate: validateEmail })}
          error={errors.email}
        />
      </AuthForm>
      <Link href="/login" className="mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline">
        <ArrowLeft aria-hidden="true" className="size-4" /> Back to login
      </Link>
    </>
  );
}
