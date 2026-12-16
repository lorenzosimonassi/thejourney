import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import type { getModuleNav, LessonNavItem, LessonStatus, TrailProgress } from "@/lib/data";
import { MODULE_SHORT_NAMES } from "@/lib/module-names";
import { StatusDot } from "@/components/status-dot";
import { cn } from "@/lib/utils";

type Modules = Awaited<ReturnType<typeof getModuleNav>>;

const BADGE_STYLE: Record<LessonStatus, string> = {
  done: "bg-owl text-on-owl",
  seen: "bg-seen text-on-owl",
  new: "bg-surface",
};

/** Módulos em lista: cada um abre e mostra suas aulas, com a bolinha de andamento e o ponto onde a pessoa parou. */
export function ModuleList({ modules, progress, current }: { modules: Modules; progress?: TrailProgress; current?: string }) {
  const last = progress?.last;
  // Já vem aberto o módulo em que a pessoa parou; sem visita nenhuma, o próximo a estudar.
  const openSlug = last?.module ?? current;
  return (
    <ol className="mx-auto hidden w-full max-w-3xl gap-3 as-list:grid">
      {modules.map((m, i) => {
        const lessons = progress?.modules.get(m.slug)?.lessons ?? [];
        const done = lessons.filter((l) => l.done).length;
        const started = lessons.some((l) => l.status !== "new");
        const status: LessonStatus = lessons.length > 0 && done === lessons.length ? "done" : started ? "seen" : "new";
        return (
          <li key={m.slug}>
            <details open={m.slug === openSlug} className="group/module rounded-2xl border-2 border-hairline">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl p-4 hover:bg-surface [&::-webkit-details-marker]:hidden">
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-lg font-bold tabular-nums", BADGE_STYLE[status])}>
                  {status === "done" ? <Check className="size-5" strokeWidth={4} aria-label={`${i + 1}, concluído`} /> : i + 1}
                </span>
                <h2 className="min-w-0 flex-1 text-lg font-bold leading-tight">{MODULE_SHORT_NAMES[m.code] ?? m.name}</h2>
                {progress && (
                  <span className="text-sm tabular-nums text-muted-foreground">
                    {done} de {lessons.length}
                  </span>
                )}
                <ChevronDown className="size-5 shrink-0 transition-transform group-open/module:rotate-180" aria-hidden />
              </summary>
              <Lessons moduleSlug={m.slug} lessons={lessons} lastTopicId={last?.topicId} />
            </details>
          </li>
        );
      })}
    </ol>
  );
}

function Lessons({ moduleSlug, lessons, lastTopicId }: { moduleSlug: string; lessons: LessonNavItem[]; lastTopicId?: string }) {
  const sections = [...new Set(lessons.map((l) => l.section))];
  return (
    <div className="grid gap-4 px-2 pb-3 pt-1">
      {sections.map((section) => (
        <div key={section}>
          {sections.length > 1 && <h3 className="px-3 pb-1 text-sm font-bold text-muted-foreground">{section}</h3>}
          <ul>
            {lessons
              .filter((l) => l.section === section)
              .map((l) => (
                <li key={l.topicId}>
                  <Link href={`/modulos/${moduleSlug}/${l.slug}`} className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 hover:bg-surface">
                    <StatusDot status={l.status} />
                    <span className="min-w-0 flex-1">{l.menuLabel}</span>
                    {l.topicId === lastTopicId && (
                      <span className="shrink-0 rounded-full bg-panel px-3 py-1 text-xs font-bold text-white">Você parou aqui</span>
                    )}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
