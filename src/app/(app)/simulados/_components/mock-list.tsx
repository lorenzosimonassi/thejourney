"use client";

import { deleteMockExam } from "@/app/actions";
import { ConfirmDelete } from "@/components/confirm-delete";
import type { MockExamsPageData } from "@/lib/data";
import { GENERAL_TOTAL, PASS_SCORE, SPECIFIC_TOTAL } from "@/lib/rules";
import { cn } from "@/lib/utils";
import { formatDay, formatDuration, formatScore } from "@/lib/format";

type Exam = MockExamsPageData["exams"][number];

/** Compara com a meta do plano; abaixo do mínimo do edital, isso vem primeiro. */
function verdict({ score, target }: Exam): { text: string; tone: string } {
  if (score < PASS_SCORE) return { text: "Abaixo do mínimo", tone: "text-warning" };
  if (target === null) return { text: "Acima do mínimo", tone: "text-muted-foreground" };
  if (score >= target) return { text: `Meta ${formatScore(target)} batida`, tone: "text-success" };
  return { text: `Faltou ${formatScore(target - score)} para a meta`, tone: "text-muted-foreground" };
}

export function MockList({ exams }: { exams: Exam[] }) {
  return (
    <ul className="divide-y divide-hairline border-t border-hairline">
      {exams.map((e) => <MockRow key={e.id} exam={e} />)}
    </ul>
  );
}

function MockRow({ exam: e }: { exam: Exam }) {
  const v = verdict(e);
  return (
    <li className="flex items-start gap-3 py-4">
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold leading-snug [overflow-wrap:anywhere]">{e.name}</h3>
        <p className="mt-1 text-sm tabular-nums text-muted-foreground">
          {formatDay(e.day)}
          {e.durationMin ? ` · ${formatDuration(e.durationMin)}` : ""}
        </p>
        <p className="mt-1 text-sm tabular-nums">
          Gerais {e.generalCorrect}/{GENERAL_TOTAL}, Específicos {e.specificCorrect}/{SPECIFIC_TOTAL}
        </p>
        {e.weakPoint && <p className="mt-1 text-sm [overflow-wrap:anywhere]">Ponto fraco: {e.weakPoint}</p>}
      </div>
      <div className="shrink-0 text-right">
        <p className="text-xl font-semibold leading-snug tabular-nums">{formatScore(e.score)}</p>
        <p className={cn("text-sm tabular-nums", v.tone)}>{v.text}</p>
      </div>
      <ConfirmDelete
        label={`Apagar simulado "${e.name}"`}
        title="Apagar este simulado?"
        description="O resultado e o XP dele serão perdidos."
        action={() => deleteMockExam(e.id)}
      />
    </li>
  );
}
