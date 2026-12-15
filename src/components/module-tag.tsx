import { cn } from "@/lib/utils";

/** Etiqueta curta do módulo (preta, texto branco). */
export function ModuleTag({ code, className }: { code: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-lg bg-ink px-2 text-xs font-bold tabular-nums text-white",
        className,
      )}
    >
      {code}
    </span>
  );
}
