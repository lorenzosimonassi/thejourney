import { AddTaskForm } from "@/components/add-task-form";
import { Panel } from "@/components/panel";
import { TaskItem } from "@/components/task-item";
import type { TaskView } from "@/lib/data";

export function TaskList({ tasks, today }: { tasks: TaskView[]; today: string }) {
  const open = tasks.filter((t) => !t.doneAt);
  const done = tasks.filter((t) => t.doneAt);
  return (
    <div className="grid gap-6">
      <AddTaskForm withDate />
      {open.length > 0 ? (
        <Panel className="py-2 md:py-2">
          <ul className="divide-y-2 divide-hairline">
            {open.map((t) => <TaskItem key={t.id} task={t} today={today} />)}
          </ul>
        </Panel>
      ) : (
        <p className="py-2 text-muted-foreground">Nenhuma tarefa pendente. As que têm data também aparecem na Semana.</p>
      )}
      {done.length > 0 && (
        <details>
          <summary className="w-fit cursor-pointer py-2 text-lg font-bold">Concluídas ({done.length})</summary>
          <ul className="mt-2 divide-y-2 divide-hairline">
            {done.map((t) => <TaskItem key={t.id} task={t} today={today} />)}
          </ul>
        </details>
      )}
    </div>
  );
}
