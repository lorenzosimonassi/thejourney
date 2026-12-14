import { Flag } from "lucide-react";
import { ProgressBar } from "@/components/progress-bar";
import { cn } from "@/lib/utils";
import { PLAN_WEEKS } from "@/lib/plan/plan-data";
import type { Stats } from "@/lib/data";

/** Painel navy: contagem regressiva, a trilha das 10 semanas e o nível. */
export function JourneyCard({
  daysLeft,
  week,
  dayOfWeek,
  simuladoWeeks,
  stats,
}: {
  daysLeft: number;
  week: number;
  dayOfWeek: number;
  simuladoWeeks: number[];
  stats: Stats;
}) {
  const { level } = stats;
  const accuracy = stats.questions ? Math.round((stats.correct / stats.questions) * 100) : null;
  const headline =
    daysLeft > 1 ? `Faltam ${daysLeft} dias` : daysLeft === 1 ? "A prova é amanhã" : daysLeft === 0 ? "Hoje é a prova" : "A prova passou";
  const weekLabel =
    week < 0 ? "O cronograma começa em 14/12" : week >= PLAN_WEEKS ? "Cronograma concluído" : `Semana ${week + 1} de ${PLAN_WEEKS}`;

  return (
    <section aria-labelledby="journey-title" className="flex flex-col gap-8 rounded-2xl bg-navy p-6 text-white md:p-8">
      <div className="grid gap-1">
        <p className="text-sm text-white/70">{weekLabel}</p>
        <h1 id="journey-title" className="text-[28px] font-semibold leading-[1.14] tracking-[-0.28px] md:text-[34px] md:tracking-[-0.4px]">
          {headline}
        </h1>
      </div>

      {/* A trilha: uma faixa por semana, o marco de simulado em cima e a prova no fim. */}
      <div>
        <ol className="flex items-end gap-1.5" aria-label="Trilha das 10 semanas até a prova">
          {Array.from({ length: PLAN_WEEKS }, (_, i) => {
            const past = i < week;
            const current = i === week;
            const fill = past ? 1 : current ? (dayOfWeek + 1) / 7 : 0;
            const hasSim = simuladoWeeks.includes(i);
            return (
              <li key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <span
                  aria-hidden
                  className={cn("size-1.5 rounded-full", hasSim ? (past ? "bg-blue-bright" : "bg-white/70") : "bg-transparent")}
                />
                <span className="relative block h-2 w-full overflow-hidden rounded-full bg-white/15">
                  <span className="absolute inset-y-0 left-0 rounded-full bg-blue-bright" style={{ width: `${fill * 100}%` }} />
                </span>
                <span className={cn("text-xs tabular-nums", current ? "font-bold text-white" : "text-white/55")}>
                  S{i + 1}
                  <span className="sr-only">
                    {current ? ", semana atual" : past ? ", concluída" : ""}
                    {hasSim ? ", tem simulado" : ""}
                  </span>
                </span>
              </li>
            );
          })}
          <li className="flex flex-col items-center gap-1.5 pl-1">
            <Flag className="size-4 text-white" aria-hidden />
            <span className="text-xs font-semibold text-white">21/02</span>
            <span className="sr-only">Prova</span>
          </li>
        </ol>
        <p className="mt-3 flex items-center gap-2 text-xs text-white/60">
          <span aria-hidden className="size-1.5 rounded-full bg-white/70" /> semana com simulado
        </p>
      </div>

      <div className="grid gap-3 border-t border-white/15 pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-xl font-semibold">Nível {level.level}</p>
          <p className="text-sm tabular-nums text-white/70">
            {level.inLevel} de {level.needed} XP para o nível {level.level + 1}
          </p>
        </div>
        <ProgressBar value={level.inLevel / level.needed} label={`XP no nível ${level.level}`} tone="onNavy" />
        <p className="text-sm text-white/80">
          {stats.questions === 0
            ? "Nenhuma questão registrada ainda. Registre as primeiras para começar a ganhar XP."
            : `${stats.questions} questões resolvidas, ${accuracy}% de acerto.`}
        </p>
      </div>
    </section>
  );
}
