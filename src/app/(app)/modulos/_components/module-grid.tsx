"use client";

import { useState } from "react";
import Link from "next/link";
import { ModuleTag } from "@/components/module-tag";
import { ProgressBar } from "@/components/progress-bar";
import { cn } from "@/lib/utils";

export interface ModuleCardData {
  id: string;
  code: string;
  slug: string;
  name: string;
  block: "ESPECIFICOS" | "GERAIS";
  weight: number;
  priority: string;
  examQuestions: number | null;
  total: number;
  done: number;
  questions: number;
  correct: number;
}

const FILTERS = [
  { value: "TODOS", label: "Todos" },
  { value: "ESPECIFICOS", label: "Específicos" },
  { value: "GERAIS", label: "Gerais" },
  { value: "PENDENTES", label: "Ainda não terminei" },
] as const;

type Filter = (typeof FILTERS)[number]["value"];

export function ModuleGrid({ modules }: { modules: ModuleCardData[] }) {
  const [filter, setFilter] = useState<Filter>("TODOS");
  const shown = modules.filter((m) =>
    filter === "TODOS" ? true : filter === "PENDENTES" ? m.done < m.total : m.block === filter,
  );

  return (
    <div className="grid gap-6">
      <div role="group" aria-label="Filtrar módulos" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.value;
          return (
            <button
              key={f.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.value)}
              className={cn(
                "h-9 rounded-full px-4 text-sm font-semibold tracking-[0.14px] transition-colors",
                active ? "bg-navy text-white" : "border border-hairline bg-white text-ink hover:bg-primary-xsoft",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <p className="rounded-2xl border border-hairline p-8 text-center text-muted-foreground">
          Você marcou todos os tópicos. Hora de focar em questões e revisão.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((m) => (
            <li key={m.id}>
              <ModuleCard m={m} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ModuleCard({ m }: { m: ModuleCardData }) {
  const pct = m.total ? m.done / m.total : 0;
  const accuracy = m.questions ? Math.round((m.correct / m.questions) * 100) : null;
  const complete = m.total > 0 && m.done === m.total;
  return (
    <Link
      href={`/modulos/${m.slug}`}
      className="flex h-full flex-col gap-4 rounded-2xl border border-hairline bg-white p-5 transition-colors hover:border-primary focus-visible:border-primary"
    >
      <div className="flex items-center justify-between gap-2">
        <ModuleTag code={m.code} />
        <span className="text-xs text-muted-foreground">
          {m.block === "ESPECIFICOS" ? "Peso 2" : `Peso 1${m.examQuestions ? `, ${m.examQuestions} questões na prova` : ""}`}
        </span>
      </div>
      <div className="grid gap-1">
        <h2 className="text-base font-semibold leading-snug tracking-[-0.048px]">{m.name}</h2>
        <p className="text-sm text-muted-foreground">Prioridade {m.priority.charAt(0).toLowerCase() + m.priority.slice(1)}</p>
      </div>
      <div className="mt-auto grid gap-2">
        <div className="flex items-baseline justify-between text-sm">
          <span className={cn("font-semibold", complete && "text-success")}>
            {complete ? "Todos os tópicos marcados" : `${m.done} de ${m.total} tópicos`}
          </span>
          <span className="tabular-nums text-muted-foreground">{Math.round(pct * 100)}%</span>
        </div>
        <ProgressBar value={pct} label={`${m.name}: ${Math.round(pct * 100)}% dos tópicos`} className="h-1.5" />
        <p className="text-sm text-muted-foreground">
          {accuracy === null ? "Nenhuma questão registrada" : `${m.questions} questões, ${accuracy}% de acerto`}
        </p>
      </div>
    </Link>
  );
}
