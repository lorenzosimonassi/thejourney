"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { deleteGoal, setGoalManualValue } from "@/app/actions";
import { ConfirmDelete } from "@/components/confirm-delete";
import { ProgressBar } from "@/components/progress-bar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { MundinhoData } from "@/lib/data";
import { formatDay, formatScore } from "@/lib/format";
import { GoalDialog } from "./goal-dialog";

type Goal = MundinhoData["goals"][number];

function progressText(g: Goal) {
  switch (g.kind) {
    case "QUESTIONS":
      return `${g.current} de ${g.target} questões`;
    case "TOPICS":
      return `${g.current} de ${g.target} tópicos${g.module ? ` em ${g.module.code}` : ""}`;
    case "REVIEWS":
      return `${g.current} de ${g.target} revisões de erros`;
    case "MOCK_SCORE": // guardada ×100
      return `Melhor nota ${formatScore(g.current / 100)} de ${formatScore(g.target / 100)}`;
    case "MANUAL":
      return `${g.current} de ${g.target}`;
  }
}

function deadlineText(g: Goal, today: string) {
  if (!g.deadline || g.completed) return null;
  return g.deadline < today ? `prazo era ${formatDay(g.deadline)}` : `até ${formatDay(g.deadline)}`;
}

export function GoalsTab({ goals, modules, today }: { goals: Goal[]; modules: MundinhoData["modules"]; today: string }) {
  return (
    <div className="grid gap-4">
      <GoalDialog modules={modules} />
      {goals.length === 0 ? (
        <p className="py-4 text-muted-foreground">Nenhuma meta ainda. As de questões, tópicos, revisões e nota avançam sozinhas.</p>
      ) : (
        <ul className="divide-y divide-hairline border-t border-hairline">
          {goals.map((g) => <GoalRow key={g.id} goal={g} today={today} />)}
        </ul>
      )}
    </div>
  );
}

function GoalRow({ goal: g, today }: { goal: Goal; today: string }) {
  const deadline = deadlineText(g, today);
  return (
    <li className="grid gap-3 py-4">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold leading-snug [overflow-wrap:anywhere]">{g.title}</h3>
          <p className="mt-1 text-sm tabular-nums text-muted-foreground">
            {progressText(g)}
            {deadline && ` · ${deadline}`}
            {g.completed && <span className="font-semibold text-success"> · Concluída</span>}
          </p>
        </div>
        <ConfirmDelete
          label={`Apagar meta "${g.title}"`}
          title="Apagar esta meta?"
          description={g.completed ? "O XP que ela deu sai da sua conta." : "Seus registros de estudo continuam salvos."}
          action={() => deleteGoal(g.id)}
        />
      </div>
      <ProgressBar value={g.pct} label={`Progresso da meta ${g.title}`} className="h-1.5" />
      {g.kind === "MANUAL" && <ManualValue goal={g} />}
    </li>
  );
}

function ManualValue({ goal: g }: { goal: Goal }) {
  const [pending, start] = useTransition();
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = Number(new FormData(e.currentTarget).get("value"));
    start(async () => {
      const r = await setGoalManualValue(g.id, value);
      if (!r.ok) toast.error(r.error);
    });
  }
  return (
    <form onSubmit={submit} className="flex gap-2">
      <Input
        key={g.current}
        name="value"
        type="number"
        inputMode="numeric"
        min={0}
        max={100000}
        required
        defaultValue={g.current}
        aria-label={`Valor atual da meta ${g.title}`}
        className="w-24"
      />
      <Button type="submit" variant="outline" disabled={pending}>Atualizar</Button>
    </form>
  );
}
