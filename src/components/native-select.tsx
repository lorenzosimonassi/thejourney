import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** <select> nativo com o visual dos inputs (melhor no celular que um popover). */
export function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className={cn("relative", className)}>
      <select
        className="h-13 w-full appearance-none rounded-xl border-2 border-hairline bg-background pl-4 pr-11 text-base outline-none focus-visible:border-ring"
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
    </div>
  );
}
