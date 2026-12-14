import { PlanBlockItem } from "@/components/plan-block-item";
import { TaskItem } from "@/components/task-item";
import { AddTaskForm } from "@/components/add-task-form";
import type { PlanEntry } from "@/lib/data";

function formatToday(day: string) {
  const s = new Date(`${day}T12:00:00Z`).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function TodayCard({
  today,
  blocks,
  tasks,
}: {
  today: string;
  blocks: PlanEntry[];
  tasks: { id: string; text: string; doneAt: Date | null; dueDate: Date | null }[];
}) {
  const checkable = blocks.filter((b) => b.kind !== "FOLGA" && b.kind !== "MARCO");
  const done = checkable.filter((b) => b.done).length;

  return (
    <section aria-labelledby="today-title" className="flex flex-col rounded-2xl border border-hairline bg-white p-6 md:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="today-title" className="text-xl font-semibold tracking-[-0.1px]">{formatToday(today)}</h2>
        {checkable.length > 0 && (
          <p className="shrink-0 text-sm tabular-nums text-muted-foreground">
            {done} de {checkable.length} blocos
          </p>
        )}
      </div>

      {blocks.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">Nenhum bloco do cronograma para hoje.</p>
      ) : (
        <ul className="mt-2 divide-y divide-hairline" aria-label="Blocos do cronograma de hoje">
          {blocks.map((b) => (
            <PlanBlockItem key={b.id} block={b} />
          ))}
        </ul>
      )}

      <div className="mt-6 border-t border-hairline pt-5">
        <h3 className="text-base font-semibold">Minhas tarefas de hoje</h3>
        {tasks.length > 0 && (
          <ul className="mt-1 divide-y divide-hairline">
            {tasks.map((t) => (
              <TaskItem key={t.id} task={t} />
            ))}
          </ul>
        )}
        <div className="mt-3">
          <AddTaskForm defaultDay={today} />
        </div>
      </div>
    </section>
  );
}
