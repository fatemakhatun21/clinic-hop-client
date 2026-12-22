"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { AuthField } from "./auth-field";
import { AuthForm } from "./auth-form";
import { validateEmail, validatePassword } from "./auth-validation";

export function LoginForm() {
  const form = useForm({ defaultValues: { email: "", password: "", rememberMe: false } });
  const { register, formState: { errors } } = form;

  return (
    <>
      <AuthForm
        form={form}
        submitLabel="Sign in"
        authenticate={({ email, password, rememberMe }) =>
          authClient.signIn.email({ email: email.trim(), password, rememberMe })
        }
      >
        <AuthField
          id="login-email"
          label="Email"
          type="email"
          autoComplete="username"
          registration={register("email", { validate: validateEmail })}
          error={errors.email}
        />
        <AuthField
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          registration={register("password", { validate: validatePassword })}
          error={errors.password}
        />
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
          <label className="flex min-h-9 cursor-pointer items-center gap-2">
            <input type="checkbox" className="size-4 shrink-0 accent-primary" {...register("rememberMe")} />
            Remember me
          </label>
          <Link href="/forgot-password" className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline">
            Forgot password?
          </Link>
        </div>
      </AuthForm>

      <div className="mt-5 border-t border-border pt-5">
        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" disabled aria-describedby="oauth-status">Google</Button>
          <Button type="button" variant="outline" disabled aria-describedby="oauth-status">GitHub</Button>
        </div>
        <p id="oauth-status" className="mt-2 text-center text-xs leading-relaxed text-muted-foreground">
          Provider sign-in is currently unavailable.
        </p>
      </div>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        New to ClinicHop?{" "}
        <Link href="/register" className="rounded-sm font-semibold text-primary underline-offset-4 hover:underline">Create an account</Link>
      </p>
    </>
  );
}
