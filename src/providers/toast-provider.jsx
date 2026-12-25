"use client";

import { useTheme } from "@/providers/theme-provider";
import { Toaster } from "sonner";

export function ToastProvider() {
  const { theme } = useTheme();
  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      toastOptions={{ className: "clinic-toast" }}
    />
  );
}
