"use client";

import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      theme="dark"
      toastOptions={{
        classNames: {
          toast:
            "liquid-glass !rounded-2xl !border-none !bg-[hsl(var(--background))] !text-foreground",
          title: "!text-foreground",
          description: "!text-muted-foreground",
        },
      }}
    />
  );
}
