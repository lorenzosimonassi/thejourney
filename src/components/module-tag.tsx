import { cn } from "@/lib/utils";

/** Etiqueta curta do módulo (cores invertidas em relação ao fundo). */
export function ModuleTag({ code, className }: { code: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-lg bg-ink px-2 text-xs font-bold tabular-nums text-paper",
        className,
      )}
    >
      {code}
    </span>
  );
}
