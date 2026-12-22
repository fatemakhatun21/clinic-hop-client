"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function AuthField({ id, label, registration, error, help, placeholder, type = "text", autoComplete }) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const visibilityLabel = `${visible ? "Hide" : "Show"} ${label.toLowerCase()}`;
  const showHelp = help && help !== error?.message;
  const describedBy = [showHelp && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ");

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <div className="relative">
        <Input
          {...registration}
          id={id}
          placeholder={placeholder}
          type={isPassword && visible ? "text" : type}
          autoComplete={autoComplete}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={cn(isPassword && "pr-12")}
        />
        {isPassword && (
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label={visibilityLabel}
            aria-controls={id}
            className="absolute top-0 right-0"
            onClick={() => setVisible((current) => !current)}
          >
            {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </Button>
        )}
      </div>
      {showHelp && <p id={`${id}-help`} className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{help}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">{error.message}</p>}
    </div>
  );
}
