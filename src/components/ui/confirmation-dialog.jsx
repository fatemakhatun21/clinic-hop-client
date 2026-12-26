"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { useRef } from "react";
import { Button } from "./button";

export function ConfirmationDialog({ title, message, busy, error, onCancel, onConfirm, returnFocus }) {
  const cancel = useRef(null);
  return <AlertDialog.Root open={!!message} onOpenChange={open => {
    if (!open && !busy) onCancel();
  }}>
    <AlertDialog.Portal>
      <AlertDialog.Backdrop className="fixed inset-0 z-60 bg-black/55 backdrop-blur-xs" />
      <AlertDialog.Popup initialFocus={cancel} finalFocus={returnFocus}
        className="fixed top-1/2 left-1/2 z-70 max-h-[90dvh] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xl outline-none sm:p-6">
        <AlertDialog.Title className="text-lg font-semibold">{title}</AlertDialog.Title>
        <AlertDialog.Description className="mt-2 text-sm leading-relaxed wrap-anywhere text-muted-foreground">
          {message}
        </AlertDialog.Description>
        {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
        <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-border pt-4">
          <Button ref={cancel} variant="outline" disabled={busy} onClick={onCancel}>Cancel</Button>
          <Button disabled={busy} onClick={onConfirm}>{busy ? "Saving…" : error ? "Try again" : "Confirm"}</Button>
        </div>
        <span className="sr-only" role="status">{busy && "Saving changes"}</span>
      </AlertDialog.Popup>
    </AlertDialog.Portal>
  </AlertDialog.Root>;
}
