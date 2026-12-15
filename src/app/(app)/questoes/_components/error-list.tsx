"use client";

import { useTransition } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { deleteError, reviewError } from "@/app/actions";
import { ModuleTag } from "@/components/module-tag";
import { Button } from "@/components/ui/button";
import type { QuestionsPageData } from "@/lib/data";
import { daysUntil, XP } from "@/lib/rules";
import { ConfirmDelete } from "@/components/confirm-delete";

type ErrorItem = QuestionsPageData["errors"][number];

function reviewLabel(lastReviewedDay: string | null, today: string) {
  if (!lastReviewedDay) return "Ainda não revisado";
  const days = daysUntil(today, lastReviewedDay);
  if (days <= 0) return "Revisado hoje";
  return days === 1 ? "Revisado ontem" : `Revisado há ${days} dias`;
}

export function ErrorList({ errors, today }: { errors: ErrorItem[]; today: string }) {
  if (errors.length === 0) {
    return <p className="py-8 text-muted-foreground">Nenhum erro anotado. Quando errar uma questão, escreva aqui a regra que faria você acertar.</p>;
  }
  return (
    <ul className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
      {errors.map((e) => <ErrorRow key={e.id} error={e} today={today} />)}
    </ul>
  );
}

function ErrorRow({ error: e, today }: { error: ErrorItem; today: string }) {
  const [pending, start] = useTransition();
  const reviewedToday = e.lastReviewedDay === today;

  function review() {
    start(async () => {
      const r = await reviewError(e.id);
      if (r.ok) toast.success(`Erro revisado · +${XP.errorReview} XP`);
      else toast.error(r.error);
    });
  }

  return (
    <li className="grid gap-4 rounded-2xl border-2 border-hairline p-5">
      <div className="flex items-start gap-3">
        <ModuleTag code={e.module.code} className="mt-0.5 shrink-0" />
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold leading-snug [overflow-wrap:anywhere]">{e.subject}</h3>
          <p className="mt-1 whitespace-pre-line [overflow-wrap:anywhere]">{e.rule}</p>
        </div>
        <ConfirmDelete
          label={`Apagar erro "${e.subject}"`}
          title="Apagar este erro?"
          description="A regra e o XP de registro e revisões dele serão perdidos."
          action={() => deleteError(e.id)}
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{reviewLabel(e.lastReviewedDay, today)}</p>
        {!reviewedToday && (
          <Button variant="outline" size="sm" disabled={pending} onClick={review} aria-label={`Marcar "${e.subject}" como revisado`}>
            <Check /> Revisei
          </Button>
        )}
      </div>
    </li>
  );
}
