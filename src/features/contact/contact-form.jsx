"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { apiOrigin } from "@/lib/api-origin.mjs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const fields = [
  {
    name: "name",
    label: "Name",
    autoComplete: "name",
    maxLength: 80,
    validate: (value) => value.trim().length >= 2 || "Enter your name.",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    maxLength: 254,
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || "Enter a valid email address.",
  },
  {
    name: "subject",
    label: "Subject",
    maxLength: 120,
    validate: (value) => value.trim().length >= 5 || "Enter a subject of at least 5 characters.",
  },
  {
    name: "message",
    label: "Message",
    maxLength: 2000,
    validate: (value) => value.trim().length >= 10 || "Enter a message of at least 10 characters.",
  },
];

export function ContactForm() {
  const [ticket, setTicket] = useState("");
  const {
    register,
    handleSubmit,
    setError, reset,
    formState: { errors, isReady, isSubmitting },
  } = useForm({ defaultValues: { name: "", email: "", subject: "", message: "" } });

  async function submit(data) {
    setTicket("");
    try {
      const response = await fetch(apiOrigin + "/api/support", {
        method: "POST", redirect: "error", credentials: "omit", signal: AbortSignal.timeout(15000),
        headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
      });
      if (response.status === 429) return setError("root", { message: "Too many requests. Try again in a minute." });
      if (response.status !== 201) throw new Error();
      const result = await response.json();
      reset();
      setTicket(result.ticket);
    } catch {
      setError("root", { message: "Ticket submission could not be confirmed. Check your connection and retry." });
    }
  }

  return (
    <Card className="min-w-0 border-t-4 border-t-primary shadow-panel sm:p-8">
      <h2 id="contact-form-title" className="text-section-title font-semibold">Support form</h2>
      <p id="contact-form-help" className="mt-2 text-sm leading-relaxed text-muted-foreground">
        All fields are required. For account and booking support only. Keep medical and payment information out of this form.
      </p>
      <form
        method="post"
        noValidate
        onSubmit={handleSubmit(submit)}
        onChange={() => setTicket("")}
        aria-labelledby="contact-form-title"
        aria-describedby="contact-form-help"
        className="mt-5"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(({ name, label, type, autoComplete, maxLength, validate }) => {
            const id = `contact-${name}`;
            const error = errors[name];
            const props = {
              id,
              maxLength,
              required: true,
              "aria-invalid": error ? true : undefined,
              "aria-describedby": error ? `${id}-error` : undefined,
              ...register(name, { validate, maxLength: { value: maxLength, message: `Use at most ${maxLength} characters.` } }),
            };

            return (
              <div key={name} className={name === "subject" || name === "message" ? "sm:col-span-2" : undefined}>
                <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
                {name === "message" ? (
                  <textarea
                    {...props}
                    rows={5}
                    className="block w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-base text-foreground hover:border-ring aria-invalid:border-destructive sm:text-sm"
                  />
                ) : (
                  <Input {...props} type={type} autoComplete={autoComplete} />
                )}
                {error && <p id={`${id}-error`} className="mt-1.5 rounded-md bg-destructive/5 px-2 py-1 text-sm text-destructive">{error.message}</p>}
              </div>
            );
          })}
        </div>
        <Button type="submit" disabled={!isReady || isSubmitting} className="mt-5 w-full sm:w-auto">{isSubmitting ? "Submitting…" : "Submit support ticket"}</Button>
        {errors.root && <p role="alert" className="mt-3 text-sm text-destructive">{errors.root.message}</p>}
        {ticket && <p role="status" className="mt-4 rounded-md bg-secondary p-3 text-sm wrap-anywhere">Ticket submitted. Save your reference <strong>{ticket}</strong>.</p>}
      </form>
    </Card>
  );
}
