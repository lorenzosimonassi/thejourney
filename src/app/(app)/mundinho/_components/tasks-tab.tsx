import { AddTaskForm } from "@/components/add-task-form";
import { TaskItem } from "@/components/task-item";
import type { MundinhoData } from "@/lib/data";

export function TasksTab({ tasks, today }: { tasks: MundinhoData["tasks"]; today: string }) {
  const open = tasks.filter((t) => !t.doneAt);
  const done = tasks.filter((t) => t.doneAt);
  return (
    <div className="grid gap-6">
      <AddTaskForm withDate />
      {open.length > 0 ? (
        <ul className="divide-y divide-hairline border-t border-hairline">
          {open.map((t) => <TaskItem key={t.id} task={t} today={today} />)}
        </ul>
      ) : (
        <p className="py-2 text-muted-foreground">Nenhuma tarefa pendente. As que têm data também aparecem em Hoje e na Semana.</p>
      )}
      {done.length > 0 && (
        <details>
          <summary className="w-fit cursor-pointer text-sm font-semibold text-muted-foreground">Concluídas ({done.length})</summary>
          <ul className="mt-2 divide-y divide-hairline border-t border-hairline">
            {done.map((t) => <TaskItem key={t.id} task={t} today={today} />)}
          </ul>
        </details>
      )}
    </div>
  );
}
