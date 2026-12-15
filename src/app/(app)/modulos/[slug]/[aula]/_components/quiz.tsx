"use client";

import { useState, useTransition } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { toast } from "sonner";
import { submitQuiz } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D", "E"];

export interface QuizQuestion {
  source: string | null;
  answer: string;
  officialKey: boolean;
  statement: React.ReactNode;
  options: React.ReactNode[];
  comment: React.ReactNode;
}

export function Quiz({
  topicId,
  questions,
  firstResult,
}: {
  topicId: string;
  questions: QuizQuestion[];
  firstResult: { total: number; correct: number } | null;
}) {
  const [picked, setPicked] = useState<Record<number, string>>({});
  const [answered, setAnswered] = useState<Record<number, string>>({});
  const [pending, start] = useTransition();

  const count = Object.keys(answered).length;
  const finished = count === questions.length;
  const correct = questions.filter((q, i) => answered[i] === q.answer).length;

  function save(all: Record<number, string>) {
    start(async () => {
      const r = await submitQuiz(topicId, questions.map((_, i) => all[i]));
      if (!r.ok) toast.error(r.error);
    });
  }

  function answer(i: number) {
    const all = { ...answered, [i]: picked[i] };
    setAnswered(all);
    if (Object.keys(all).length === questions.length) save(all);
  }

  return (
    <div className="grid grid-cols-1 gap-5">
      {questions.map((q, i) => (
        <QuestionCard
          key={i}
          number={i + 1}
          question={q}
          picked={picked[i]}
          answered={answered[i]}
          onPick={(letter) => setPicked((p) => ({ ...p, [i]: letter }))}
          onAnswer={() => answer(i)}
        />
      ))}
      <div className={cn("rounded-2xl p-5 md:p-8", finished ? "bg-panel text-white" : "border-2 border-hairline")} aria-live="polite">
        {finished ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-3xl font-bold">Você acertou {correct} de {questions.length}</p>
              <p className="text-white/80">
                {correct === questions.length
                  ? "Gabaritou. Pode seguir para a próxima aula."
                  : "Releia os comentários do que errou antes de seguir."}
              </p>
            </div>
            <Button variant="go" disabled={pending} onClick={() => { setPicked({}); setAnswered({}); }}>
              <RotateCcw /> Refazer
            </Button>
          </div>
        ) : (
          <p className="font-bold">{count} de {questions.length} respondidas</p>
        )}
        {firstResult && (
          <p className={cn("mt-2 text-sm", finished ? "text-white/80" : "text-muted-foreground")}>
            Valendo nas suas estatísticas: {firstResult.correct} de {firstResult.total}, da primeira vez que você respondeu.
          </p>
        )}
      </div>
    </div>
  );
}

function QuestionCard({
  number,
  question: q,
  picked,
  answered,
  onPick,
  onAnswer,
}: {
  number: number;
  question: QuizQuestion;
  picked?: string;
  answered?: string;
  onPick: (letter: string) => void;
  onAnswer: () => void;
}) {
  const right = answered === q.answer;
  return (
    <fieldset className="min-w-0 rounded-2xl border-2 border-hairline p-5 md:p-8">
      <legend className="sr-only">Questão {number}</legend>
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-2xl font-bold" aria-hidden>Questão {number}</span>
        <span className={cn("rounded-lg px-2.5 py-1 text-sm font-bold", q.source ? "bg-ink text-paper" : "bg-surface")}>
          {q.source ? "Caiu em prova" : "Inédita"}
        </span>
        {q.source && <span className="text-sm text-muted-foreground">{q.source.replace(" | ", " · ")}</span>}
      </div>
      {q.statement}
      <div className="mt-5 grid grid-cols-1 gap-3">
        {q.options.map((option, i) => {
          const letter = LETTERS[i];
          const isAnswer = Boolean(answered) && letter === q.answer;
          const isWrong = answered === letter && !right;
          return (
            <label
              key={letter}
              className={cn(
                "flex min-w-0 items-start gap-3 rounded-xl border-2 p-3 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50",
                !answered && "cursor-pointer hover:bg-surface",
                isAnswer ? "border-owl bg-owl-soft" : isWrong || (!answered && picked === letter) ? "border-ink" : "border-hairline",
              )}
            >
              <input
                type="radio"
                name={`questao-${number}`}
                value={letter}
                checked={picked === letter}
                disabled={Boolean(answered)}
                onChange={() => onPick(letter)}
                className="sr-only"
              />
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-lg font-bold",
                  isAnswer ? "bg-owl text-on-owl" : isWrong || (!answered && picked === letter) ? "bg-ink text-paper" : "bg-surface",
                )}
              >
                {isAnswer ? <Check className="size-5 stroke-[4]" aria-hidden /> : isWrong ? <X className="size-5 stroke-[4]" aria-hidden /> : letter}
                {(isAnswer || isWrong) && <span className="sr-only">{letter}, {isAnswer ? "resposta certa" : "sua resposta, errada"}</span>}
              </span>
              <div className="min-w-0 flex-1 pt-0.5">{option}</div>
            </label>
          );
        })}
      </div>
      {answered ? (
        <div className="mt-5 rounded-2xl bg-surface p-5" role="status">
          <p className="mb-1.5 text-xl font-bold">{right ? "Certa resposta!" : `Não foi dessa vez. A certa é a ${q.answer}.`}</p>
          {q.comment}
          {!q.officialKey && (
            <p className="mt-2 text-sm text-muted-foreground">
              Não encontramos o gabarito oficial desta prova. A resposta foi conferida na elaboração da aula.
            </p>
          )}
        </div>
      ) : (
        <Button className="mt-5" disabled={!picked} onClick={onAnswer}>Responder</Button>
      )}
    </fieldset>
  );
}
