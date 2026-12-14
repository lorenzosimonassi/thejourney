import { cn } from "@/lib/utils";

/** Etiqueta curta do módulo (skill-chip do design: 2px, fundo surface, texto navy). */
export function ModuleTag({ code, className }: { code: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center rounded-[2px] bg-surface px-1.5 text-xs font-semibold tabular-nums text-navy",
        className,
      )}
    >
      {code}
    </span>
  );
}
