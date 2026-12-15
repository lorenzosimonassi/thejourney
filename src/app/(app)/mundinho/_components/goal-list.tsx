"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { deleteGoal, setGoalManualValue } from "@/app/actions";
import { ConfirmDelete } from "@/components/confirm-delete";
import { ProgressBar } from "@/components/progress-bar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { GoalView, ModuleOptions } from "@/lib/data";
import { formatDay } from "@/lib/format";
import { GoalDialog } from "./goal-dialog";
import { progressText } from "./goal-progress";

function deadlineText(g: GoalView, today: string) {
  if (!g.deadline || g.completed) return null;
  return g.deadline < today ? `prazo era ${formatDay(g.deadline)}` : `até ${formatDay(g.deadline)}`;
}

export function GoalList({ goals, modules, today }: { goals: GoalView[]; modules: ModuleOptions; today: string }) {
  return (
    <div className="grid gap-6">
      <GoalDialog modules={modules} />
      {goals.length === 0 ? (
        <p className="py-4 text-muted-foreground">Nenhuma meta ainda. As de questões, tópicos, revisões e nota avançam sozinhas.</p>
      ) : (
        <ul className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
          {goals.map((g) => <GoalRow key={g.id} goal={g} today={today} />)}
        </ul>
      )}
    </div>
  );
}

function GoalRow({ goal: g, today }: { goal: GoalView; today: string }) {
  const deadline = deadlineText(g, today);
  return (
    <li className="grid gap-4 rounded-2xl border-2 border-hairline p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold leading-snug [overflow-wrap:anywhere]">{g.title}</h2>
          <p className="mt-1 text-base tabular-nums text-muted-foreground">
            {progressText(g)}
            {deadline && ` · ${deadline}`}
            {g.completed && <span className="font-bold text-owl-ink"> · Concluída</span>}
          </p>
        </div>
        <ConfirmDelete
          label={`Apagar meta "${g.title}"`}
          title="Apagar esta meta?"
          description={g.completed ? "O XP que ela deu sai da sua conta." : "Seus registros de estudo continuam salvos."}
          action={() => deleteGoal(g.id)}
        />
      </div>
      <ProgressBar value={g.pct} label={`Progresso da meta ${g.title}`} />
      {g.kind === "MANUAL" && <ManualValue goal={g} />}
    </li>
  );
}

function ManualValue({ goal: g }: { goal: GoalView }) {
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
    <form onSubmit={submit} className="flex gap-3">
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
        className="w-32"
      />
      <Button type="submit" variant="outline" disabled={pending}>Atualizar</Button>
    </form>
  );
}
