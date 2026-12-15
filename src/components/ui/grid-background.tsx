import { cn } from "@/lib/utils"

/**
 * Grid animado com brilho verde, largo e baixo: a máscara oval apaga as bordas aos poucos.
 * Decorativo; o elemento pai precisa ser `relative isolate overflow-hidden`.
 */
export function GridBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[min(60rem,150vw)] w-[150vw] sm:w-[120vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden",
        "[mask-image:radial-gradient(closest-side,black_45%,transparent)]",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(88_204_2/0.28),rgb(88_204_2/0.08)_55%,transparent)]" />
      {/* Anda exatamente uma célula (40px) por ciclo, então o laço não tem emenda. */}
      <div className="absolute -inset-10 animate-grid-drift bg-[linear-gradient(to_right,color-mix(in_srgb,var(--tj-ink)_14%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--tj-ink)_14%,transparent)_1px,transparent_1px)] bg-size-[40px_40px]" />
    </div>
  )
}
