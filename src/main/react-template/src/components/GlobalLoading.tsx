// components/GlobalLoading.tsx
import * as React from "react";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLoadingStore } from "./common/store/global-loading";

export function GlobalLoading() {
  const open = useLoadingStore((s) => s.open);
  const message = useLoadingStore((s) => s.message);

  if (!open) return null;

  return (
    <div className={cn("fixed inset-0 z-[1000] grid place-items-center", "bg-background/70 backdrop-blur-sm")} aria-live="polite" aria-busy="true" role="alert">
      <div className="rounded-2xl border bg-card p-6 shadow-xl flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />
        <p className="text-sm text-muted-foreground">{message ?? "Carregando..."}</p>
      </div>
    </div>
  );
}
