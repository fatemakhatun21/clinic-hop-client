"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { GoogleSignIn } from "./google-sign-in";
import { ProfilePhoto, usePhotoUpload } from "./profile-photo";
import { AuthField } from "./auth-field";
import { AuthForm } from "./auth-form";
import {
  PASSWORD_HELP,
  PUBLIC_ACCOUNT_ROLES,
  validateEmail,
  validatePassword,
  validatePublicRole,
} from "./auth-validation";

export function RegisterForm() {
  const form = useForm({
    defaultValues: { name: "", email: "", password: "", confirmPassword: "", role: "" },
  });
  const { register, formState: { errors } } = form;

  const photoUpload = usePhotoUpload();

  async function registerAccount({ name, email, password, photo, role }) {
    const image = photo?.length ? await photoUpload.upload(photo[0])
      : new URL("/brand/avatar.svg", window.location.origin).href;
    if (!image) return { error: { code: "PHOTO_UPLOAD_FAILED" } };
    return authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      image,
      requestedRole: role,
    });
  }

  return (
    <>
      <AuthForm
        form={form}
        submitLabel={photoUpload.failure ? "Retry upload and create account" : "Create account"}
        authenticate={registerAccount}
      >
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <AuthField
            id="register-name"
            label="Full name"
            placeholder="Your full name"
            autoComplete="name"
            registration={register("name", { validate: (value) => Boolean(value.trim()) || "Enter your full name." })}
            error={errors.name}
          />
          <AuthField
            id="register-email"
            label="Email"
            placeholder="you@example.com"
            type="email"
            autoComplete="email"
            registration={register("email", { validate: validateEmail })}
            error={errors.email}
          />
          <AuthField
            id="register-password"
            label="Password"
            placeholder="Create a password"
            type="password"
            autoComplete="new-password"
            help={PASSWORD_HELP}
            registration={register("password", { validate: validatePassword, deps: "confirmPassword" })}
            error={errors.password}
          />
          <AuthField
            id="register-confirm-password"
            label="Confirm password"
            placeholder="Repeat your password"
            type="password"
            autoComplete="new-password"
            registration={register("confirmPassword", {
              required: "Confirm your password.",
              validate: (value, { password }) => value === password || "Passwords must match.",
            })}
            error={errors.confirmPassword}
          />
        </div>
        <div>
          <label htmlFor="register-role" className="mb-1.5 block text-sm font-medium">Account type</label>
          <select
            id="register-role"
            required
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-base text-foreground sm:text-sm aria-invalid:border-destructive"
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? "register-role-error" : undefined}
            {...register("role", { validate: validatePublicRole })}
          >
            <option value="" disabled>Choose your account type</option>
            {PUBLIC_ACCOUNT_ROLES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
          {errors.role && <p id="register-role-error" className="mt-1.5 text-sm text-destructive">{errors.role.message}</p>}
        </div>
        <ProfilePhoto optional register={register} error={errors.photo} upload={photoUpload} />
      </AuthForm>
      <GoogleSignIn registering disabled={form.formState.isSubmitting} />
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline">Sign in</Link>
      </p>
    </>
  );
}
