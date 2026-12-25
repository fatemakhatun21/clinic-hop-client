"use client";

import { useForm } from "react-hook-form";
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
  const {
    register,
    handleSubmit,
    formState: { errors, isReady, isSubmitSuccessful },
  } = useForm({ defaultValues: { name: "", email: "", subject: "", message: "" } });

  function handleValidDraft() {
    // Wire ticket delivery here once the API is available. For now RHF records validation only.
  }

  return (
    <Card className="min-w-0 border-t-4 border-t-primary shadow-panel sm:p-8">
      <h2 id="contact-form-title" className="text-section-title font-semibold">Support form</h2>
      <p id="contact-form-help" className="mt-2 text-sm leading-relaxed text-muted-foreground">
        All fields are required. Ticket delivery is currently unavailable. Please keep medical records and other sensitive information out of this form.
      </p>
      <form
        method="post"
        noValidate
        onSubmit={handleSubmit(handleValidDraft)}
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
        <Button type="submit" disabled={!isReady} className="mt-5 w-full sm:w-auto">Check message</Button>
        {isSubmitSuccessful && <p role="status" className="mt-4 rounded-md bg-secondary p-3 text-sm">Your entries passed validation. No ticket was created.</p>}
      </form>
    </Card>
  );
}
