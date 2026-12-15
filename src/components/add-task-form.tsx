"use client";

import { useRef, useTransition } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { createTask } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function AddTaskForm({ defaultDay, withDate = false }: { defaultDay?: string; withDate?: boolean }) {
  const [pending, start] = useTransition();
  const ref = useRef<HTMLFormElement>(null);
  return (
    <form
      ref={ref}
      className="flex flex-wrap gap-3"
      action={(fd) =>
        start(async () => {
          const r = await createTask({ text: String(fd.get("text") ?? ""), dueDate: (fd.get("dueDate") as string) || defaultDay || null });
          if (!r.ok) toast.error(r.error);
          else ref.current?.reset();
        })
      }
    >
      <Input name="text" aria-label="Nova tarefa" placeholder="Nova tarefa…" required className="min-w-0 flex-1 basis-48" />
      {withDate && <Input name="dueDate" type="date" aria-label="Data da tarefa" defaultValue={defaultDay} className="w-auto" />}
      <Button type="submit" variant="outline" disabled={pending}>
        <Plus /> Adicionar
      </Button>
    </form>
  );
}
