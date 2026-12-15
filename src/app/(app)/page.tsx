import { Suspense } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { getModuleNav, getModuleProgress } from "@/lib/data";
import { MODULE_SHORT_NAMES } from "@/lib/module-names";
import { requireUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import { ModuleArt } from "./_components/module-art";

type Modules = Awaited<ReturnType<typeof getModuleNav>>;
type Step = "done" | "current" | "next";

// A cor do card diz em que ponto da trilha ele está. --p pinta os objetos da ilustração.
const STEP_STYLE: Record<Step, string> = {
  done: "bg-owl-soft [--p:var(--background)]",
  current: "bg-panel text-white ring-4 ring-owl [--p:#3a3a3a]",
  next: "bg-card shadow-[inset_0_0_0_2px_var(--tj-hairline)] [--p:var(--tj-surface)]",
};

/** A trilha sai pronta do cache; o progresso da pessoa chega em seguida. */
export default async function HomePage() {
  const modules = await getModuleNav();
  return (
    <>
      <h1 className="sr-only">Módulos, na ordem de estudo</h1>
      <Suspense fallback={<Trail modules={modules} />}>
        <MyTrail modules={modules} />
      </Suspense>
    </>
  );
}

async function MyTrail({ modules }: { modules: Modules }) {
  const user = await requireUser();
  return <Trail modules={modules} progress={await getModuleProgress(user.id)} />;
}

function Trail({ modules, progress }: { modules: Modules; progress?: Map<string, number> }) {
  // O passo atual é o primeiro módulo ainda não concluído.
  const current = progress && modules.find((m) => (progress.get(m.slug) ?? 0) < 1)?.slug;
  return (
    <ol className="trail grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {modules.map((m, i) => {
        const value = progress?.get(m.slug) ?? 0;
        const step: Step = value === 1 ? "done" : m.slug === current ? "current" : "next";
        // Só mostra 100% quando está mesmo completo.
        const pct = Math.floor(value * 100);
        return (
          <li key={m.slug}>
            <Link
              href={`/modulos/${m.slug}`}
              aria-current={step === "current" ? "step" : undefined}
              className={cn(
                "group flex h-80 flex-col rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1 active:translate-y-0",
                STEP_STYLE[step],
              )}
            >
              <span className="flex items-center justify-between">
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-full text-xl font-bold tabular-nums",
                    step === "next" ? "bg-surface" : "bg-owl text-on-owl",
                  )}
                >
                  {step === "done" ? <Check className="size-6" strokeWidth={4} aria-label={`${i + 1}, concluído`} /> : i + 1}
                </span>
                <span className={cn("text-2xl font-bold tabular-nums", !progress && "invisible")}>{pct}%</span>
              </span>
              <ModuleArt code={m.code} className="my-3 min-h-0 w-full flex-1" />
              <h2 className="text-xl font-bold leading-tight">{MODULE_SHORT_NAMES[m.code] ?? m.name}</h2>
              <span aria-hidden className="mt-3 block h-2.5 shrink-0 overflow-hidden rounded-full bg-current/15">
                <span className="block h-full rounded-full bg-owl" style={{ width: `${value * 100}%` }} />
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
