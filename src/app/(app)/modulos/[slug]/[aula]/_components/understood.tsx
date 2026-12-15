"use client";

import { useOptimistic, useTransition } from "react";
import { toast } from "sonner";
import { toggleTopic } from "@/app/actions";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

/** Fim da aula: confirmar que entendeu marca o tópico no edital e libera as questões. */
export function Understood({ topicId, understood, questions }: { topicId: string; understood: boolean; questions: number }) {
  const [checked, setChecked] = useOptimistic(understood);
  const [pending, start] = useTransition();

  function toggle(value: boolean) {
    start(async () => {
      setChecked(value);
      const r = await toggleTopic(topicId, value);
      if (!r.ok) toast.error(r.error);
      else if (value) toast.success("Conteúdo entendido", { description: `${questions} questões liberadas logo abaixo.` });
    });
  }

  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-5 md:p-6",
        checked ? "border-owl bg-owl-soft" : "border-ink hover:bg-surface",
      )}
    >
      <Checkbox checked={checked} disabled={pending} onCheckedChange={(v) => toggle(v === true)} />
      <span>
        <span className="block text-2xl font-bold leading-tight">Entendi este conteúdo</span>
        <span className="block text-muted-foreground">
          {checked ? "Marcado no seu edital. Agora pratique com as questões." : "Marque para liberar as perguntas e respostas."}
        </span>
      </span>
    </label>
  );
}
