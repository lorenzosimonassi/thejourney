import { Check } from "lucide-react";
import type { LessonStatus } from "@/lib/data";
import { cn } from "@/lib/utils";

export const STATUS_LABEL: Record<LessonStatus, string> = { done: "Concluído", seen: "Visto, falta concluir", new: "Ainda não visto" };

const STATUS_STYLE: Record<LessonStatus, string> = {
  done: "border-owl bg-owl text-on-owl",
  seen: "border-seen bg-seen",
  new: "border-mid",
};

/** Bolinha de andamento de uma aula: verde concluída, amarela só vista, vazia não vista. */
export function StatusDot({ status }: { status: LessonStatus }) {
  return (
    <span className={cn("grid size-5 shrink-0 place-items-center rounded-full border-2", STATUS_STYLE[status])}>
      {status === "done" && <Check className="size-3.5 stroke-[4]" aria-hidden />}
      <span className="sr-only">{STATUS_LABEL[status]}</span>
    </span>
  );
}
