"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { cn } from "@/lib/utils";
import { AuthField } from "./auth-field";
import { AuthForm } from "./auth-form";
import {
  PASSWORD_HELP,
  PUBLIC_ACCOUNT_ROLES,
  validateEmail,
  validatePassword,
  validateProfileImageUrl,
  validatePublicRole,
} from "./auth-validation";

export function RegisterForm() {
  const form = useForm({
    defaultValues: { name: "", email: "", password: "", confirmPassword: "", profileImageUrl: "", role: "" },
  });
  const { register, formState: { errors } } = form;

  function registerAccount({ name, email, password, profileImageUrl, role }) {
    return authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      image: profileImageUrl.trim(),
      requestedRole: role,
    });
  }

  return (
    <>
      <AuthForm
        form={form}
        submitLabel="Create account"
        authenticate={registerAccount}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <AuthField
            id="register-name"
            label="Full name"
            autoComplete="name"
            registration={register("name", { validate: (value) => Boolean(value.trim()) || "Enter your full name." })}
            error={errors.name}
          />
          <AuthField
            id="register-email"
            label="Email"
            type="email"
            autoComplete="email"
            registration={register("email", { validate: validateEmail })}
            error={errors.email}
          />
          <AuthField
            id="register-password"
            label="Password"
            type="password"
            autoComplete="new-password"
            help={PASSWORD_HELP}
            registration={register("password", { validate: validatePassword, deps: "confirmPassword" })}
            error={errors.password}
          />
          <AuthField
            id="register-confirm-password"
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            registration={register("confirmPassword", {
              required: "Confirm your password.",
              validate: (value, { password }) => value === password || "Passwords must match.",
            })}
            error={errors.confirmPassword}
          />
        </div>
        <AuthField
          id="register-profile-image-url"
          label="Profile image URL"
          type="url"
          registration={register("profileImageUrl", { validate: validateProfileImageUrl })}
          error={errors.profileImageUrl}
        />
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">Account type</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {PUBLIC_ACCOUNT_ROLES.map(({ value, label }) => (
              <label
                key={value}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-input px-3 py-2 text-sm hover:border-ring has-checked:border-ring has-checked:bg-accent",
                  errors.role && "border-destructive",
                )}
              >
                <input
                  type="radio"
                  value={value}
                  required
                  aria-describedby={errors.role ? "register-role-error" : undefined}
                  className="size-4 shrink-0 accent-primary"
                  {...register("role", { validate: validatePublicRole })}
                />
                {label}
              </label>
            ))}
          </div>
          {errors.role && <p id="register-role-error" className="mt-1.5 text-sm text-destructive">{errors.role.message}</p>}
        </fieldset>
      </AuthForm>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline">Sign in</Link>
      </p>
    </>
  );
}
