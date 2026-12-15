"use client";

import { deleteQuestionLog } from "@/app/actions";
import { InlineMarkdown } from "@/components/markdown";
import { ModuleTag } from "@/components/module-tag";
import type { QuestionsPageData } from "@/lib/data";
import { addDays, dayToDate } from "@/lib/rules";
import { ConfirmDelete } from "@/components/confirm-delete";

type Log = QuestionsPageData["logs"][number];

const dayFormat = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

function dayLabel(day: string, today: string) {
  if (day === today) return "Hoje";
  if (day === addDays(today, -1)) return "Ontem";
  const label = dayFormat.format(dayToDate(day));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function LogHistory({ logs, today }: { logs: Log[]; today: string }) {
  if (logs.length === 0) {
    return <p className="py-8 text-muted-foreground">Nada por aqui ainda. Resolveu questões? Use Registrar questões, no topo da página.</p>;
  }
  const days = new Map<string, Log[]>();
  for (const l of logs) days.set(l.day, [...(days.get(l.day) ?? []), l]);

  return (
    <div className="grid gap-8">
      {[...days].map(([day, items]) => (
        <section key={day}>
          <h2 className="pb-2 text-sm font-semibold text-muted-foreground">{dayLabel(day, today)}</h2>
          <ul className="divide-y divide-hairline border-t border-hairline">
            {items.map((l) => <LogRow key={l.id} log={l} />)}
          </ul>
        </section>
      ))}
    </div>
  );
}

function LogRow({ log: l }: { log: Log }) {
  const details = [l.source, l.errors > 0 && `${l.errors} ${l.errors === 1 ? "erro anotado" : "erros anotados"}`].filter(Boolean);
  return (
    <li className="flex items-center gap-3 py-3">
      <ModuleTag code={l.module.code} className="shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="leading-snug">{l.topic ? <InlineMarkdown>{l.topic}</InlineMarkdown> : l.module.name}</p>
        {details.length > 0 && <p className="mt-0.5 text-sm text-muted-foreground">{details.join(" · ")}</p>}
      </div>
      <p className="shrink-0 text-right text-sm tabular-nums">
        <span className="font-semibold">{l.correct}/{l.total}</span>
        <span className="ml-2 inline-block w-10 text-muted-foreground">{Math.round((l.correct / l.total) * 100)}%</span>
      </p>
      <ConfirmDelete
        label={`Apagar registro de ${l.correct}/${l.total} em ${l.module.name}`}
        title="Apagar este registro?"
        description={
          l.errors > 0
            ? `O XP dele sai da sua conta, e ${l.errors === 1 ? "o erro anotado" : `os ${l.errors} erros anotados`} nele também ${l.errors === 1 ? "sai" : "saem"} do caderno.`
            : "O XP dele sai da sua conta."
        }
        action={() => deleteQuestionLog(l.id)}
      />
    </li>
  );
}
