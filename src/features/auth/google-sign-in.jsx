"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function GoogleSignIn({ registering = false, disabled = false }) {
  const [pending, setPending] = useState(false);
  const params = useSearchParams();

  async function continueWithGoogle() {
    setPending(true);
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: window.location.origin + "/",
        errorCallbackURL: window.location.origin + "/login",
      });
      if (!error) return;
    } catch {
      // Keep provider details out of the UI.
    }
    setPending(false);
    toast.error("Could not start Google sign-in. Please try again.");
  }

  return (
    <div className="mt-5 border-t border-border pt-5">
      {params.has("error") && (
        <p role="alert" className="mb-3 text-sm text-destructive">
          Google sign-in didn’t finish. If you registered with a password, sign in with it instead.
        </p>
      )}
      <Button
        type="button"
        variant="outline"
        className="h-auto min-h-11 w-full gap-2.5 bg-card px-3 py-2.5 whitespace-normal focus-visible:border-ring"
        disabled={pending || disabled}
        onClick={continueWithGoogle}
      >
        <Image unoptimized src="/brand/google-g.png" width={20} height={20} alt="" className="size-5 shrink-0 object-contain" />
        <span className="text-center leading-5">{pending ? "Opening Google…" : "Continue with Google"}</span>
      </Button>
      {registering && (
        <p className="mt-2 text-center text-xs text-muted-foreground">
          New Google accounts start as patients. Doctors and operators should register by email.
        </p>
      )}
    </div>
  );
}
