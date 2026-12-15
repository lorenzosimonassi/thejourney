"use client";

import { useState } from "react";
import { LineTab, LineTabsList } from "@/components/line-tab";
import { NativeSelect } from "@/components/native-select";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import type { QuestionsPageData } from "@/lib/data";
import { AddErrorDialog } from "./add-error-dialog";
import { ErrorList } from "./error-list";
import { LogHistory } from "./log-history";

export function QuestionsView({ modules, logs, errors, today }: QuestionsPageData & { today: string }) {
  const [selected, setSelected] = useState("");

  // Só entram no filtro os módulos que têm algum registro.
  const used = new Set([...logs, ...errors].map((x) => x.module.id));
  const options = modules.filter((m) => used.has(m.id));
  const moduleId = used.has(selected) ? selected : "";

  const shownLogs = moduleId ? logs.filter((l) => l.module.id === moduleId) : logs;
  const shownErrors = moduleId ? errors.filter((e) => e.module.id === moduleId) : errors;
  const total = shownLogs.reduce((s, l) => s + l.total, 0);
  const correct = shownLogs.reduce((s, l) => s + l.correct, 0);
  const toReview = shownErrors.filter((e) => e.reviewCount === 0).length;

  return (
    <div className="grid grid-cols-1 gap-6">
      {options.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xl font-bold tabular-nums">
            {total > 0
              ? `${total} ${total === 1 ? "questão" : "questões"}, ${Math.round((correct / total) * 100)}% de acerto`
              : "Nenhuma questão registrada"}
          </p>
          <NativeSelect
            aria-label="Filtrar por módulo"
            className="w-full sm:w-72"
            value={moduleId}
            onChange={(e) => setSelected(e.target.value)}
          >
            <option value="">Todos os módulos</option>
            {options.map((m) => (
              <option key={m.id} value={m.id}>{m.code} · {m.name}</option>
            ))}
          </NativeSelect>
        </div>
      )}

      <Tabs defaultValue="historico" className="gap-6">
        <LineTabsList>
          <LineTab value="historico">Histórico</LineTab>
          <LineTab value="erros">
            Caderno de erros
            {toReview > 0 && (
              <span className="tabular-nums">
                ({toReview}<span className="sr-only"> para revisar</span>)
              </span>
            )}
          </LineTab>
        </LineTabsList>
        <TabsContent value="historico" className="text-base">
          <LogHistory logs={shownLogs} today={today} />
        </TabsContent>
        <TabsContent value="erros" className="grid gap-4 text-base">
          <AddErrorDialog modules={modules} defaultModuleId={moduleId} />
          <ErrorList errors={shownErrors} today={today} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
