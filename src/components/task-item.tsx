"use client";

import { useOptimistic, useTransition } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { deleteTask, toggleTask } from "@/app/actions";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { formatDay } from "@/lib/format";
import { dateToDay } from "@/lib/rules";
import { cn } from "@/lib/utils";

/** Com `today`, mostra a data (e se atrasou) no lugar da legenda "Minha tarefa". */
export function TaskItem({ task, today }: { task: { id: string; text: string; doneAt: Date | null; dueDate: Date | null }; today?: string }) {
  const [done, setDone] = useOptimistic(!!task.doneAt);
  const [, start] = useTransition();
  const id = `task-${task.id}`;
  const due = task.dueDate && dateToDay(task.dueDate);
  const late = !!due && !!today && due < today && !done;
  const caption = !today ? "Minha tarefa" : due ? `${formatDay(due)}${late ? " · atrasada" : ""}` : null;
  return (
    <li className="group flex items-start gap-3 py-3">
      <Checkbox
        id={id}
        checked={done}
        className="mt-0.5"
        onCheckedChange={(v) =>
          start(async () => {
            setDone(v === true);
            const r = await toggleTask(task.id, v === true);
            if (!r.ok) toast.error(r.error);
          })
        }
      />
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className={cn("block text-[15px] leading-snug", done && "text-muted-foreground line-through decoration-mid")}>
          {task.text}
        </label>
        {caption && <p className={cn("mt-1 text-xs", late ? "text-warning" : "text-muted-foreground")}>{caption}</p>}
      </div>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Apagar tarefa "${task.text}"`}
        className="opacity-60 hover:opacity-100"
        onClick={() =>
          start(async () => {
            const r = await deleteTask(task.id);
            if (!r.ok) toast.error(r.error);
          })
        }
      >
        <X />
      </Button>
    </li>
  );
}
