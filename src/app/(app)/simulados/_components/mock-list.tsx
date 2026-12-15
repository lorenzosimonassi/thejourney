"use client";

import { deleteMockExam } from "@/app/actions";
import { ConfirmDelete } from "@/components/confirm-delete";
import type { MockExamsPageData } from "@/lib/data";
import { GENERAL_TOTAL, PASS_SCORE, SPECIFIC_TOTAL } from "@/lib/rules";
import { formatDay, formatDuration, formatScore } from "@/lib/format";

type Exam = MockExamsPageData["exams"][number];

/** Compara com a meta do plano; abaixo do mínimo do edital, isso vem primeiro. */
function verdict({ score, target }: Exam): { text: string; tone: string } {
  if (score < PASS_SCORE) return { text: "Abaixo do mínimo", tone: "font-bold text-ink" };
  if (target === null) return { text: "Acima do mínimo", tone: "text-muted-foreground" };
  if (score >= target) return { text: `Meta ${formatScore(target)} batida`, tone: "font-bold text-owl-ink" };
  return { text: `Faltou ${formatScore(target - score)} para a meta`, tone: "text-muted-foreground" };
}

export function MockList({ exams }: { exams: Exam[] }) {
  return (
    <ul className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
      {exams.map((e) => <MockRow key={e.id} exam={e} />)}
    </ul>
  );
}

function MockRow({ exam: e }: { exam: Exam }) {
  const v = verdict(e);
  return (
    <li className="grid gap-3 rounded-2xl border-2 border-hairline p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold leading-snug [overflow-wrap:anywhere]">{e.name}</h3>
          <p className="text-sm tabular-nums text-muted-foreground">
            {formatDay(e.day)}
            {e.durationMin ? ` · ${formatDuration(e.durationMin)}` : ""}
          </p>
        </div>
        <ConfirmDelete
          label={`Apagar simulado "${e.name}"`}
          title="Apagar este simulado?"
          description="O resultado e o XP dele serão perdidos."
          action={() => deleteMockExam(e.id)}
        />
      </div>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 tabular-nums">
        <p className="text-5xl font-bold leading-none">{formatScore(e.score)}</p>
        <p className={v.tone}>{v.text}</p>
      </div>
      <p className="tabular-nums">
        Gerais {e.generalCorrect}/{GENERAL_TOTAL} · Específicos {e.specificCorrect}/{SPECIFIC_TOTAL}
      </p>
      {e.weakPoint && <p className="[overflow-wrap:anywhere]"><strong className="font-bold">Ponto fraco:</strong> {e.weakPoint}</p>}
    </li>
  );
}
