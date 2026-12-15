"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { logQuestions } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/native-select";
import { isoDay } from "@/lib/rules";

export interface ModuleOption {
  id: string;
  code: string;
  name: string;
  topics: { id: string; text: string }[];
}

export function LogQuestionsDialog({
  modules,
  defaultModuleId,
  trigger,
}: {
  modules: ModuleOption[];
  defaultModuleId?: string;
  trigger: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const [moduleId, setModuleId] = useState(defaultModuleId ?? "");
  const [topicId, setTopicId] = useState("");
  const [date, setDate] = useState(isoDay());
  const [total, setTotal] = useState("");
  const [correct, setCorrect] = useState("");
  const [source, setSource] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const topics = modules.find((m) => m.id === moduleId)?.topics ?? [];

  function reset() {
    setTopicId("");
    setTotal("");
    setCorrect("");
    setSource("");
    setMessage(null);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    start(async () => {
      const res = await logQuestions({
        moduleId,
        topicId: topicId || null,
        date,
        total: Number(total),
        correct: Number(correct),
        source,
      });
      if (!res.ok) {
        setMessage(res.error);
        return;
      }
      const t = Number(total);
      const c = Number(correct);
      toast.success("Questões registradas", { description: `${c} de ${t} (${Math.round((c / t) * 100)}%)` });
      reset();
      setOpen(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setMessage(null); }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Registrar questões</DialogTitle>
          <DialogDescription>Anote o que você resolveu no Qconcursos, Tec, PCI ou em uma prova antiga.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="lq-module">Módulo</Label>
            <NativeSelect id="lq-module" required value={moduleId} onChange={(e) => { setModuleId(e.target.value); setTopicId(""); }}>
              <option value="" disabled>Escolha…</option>
              {modules.map((m) => (
                <option key={m.id} value={m.id}>{m.code} · {m.name}</option>
              ))}
            </NativeSelect>
          </div>
          {topics.length > 0 && (
            <div className="grid gap-1.5">
              <Label htmlFor="lq-topic">Tópico <span className="font-normal text-muted-foreground">(opcional)</span></Label>
              <NativeSelect id="lq-topic" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
                <option value="">Módulo inteiro</option>
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>{t.text.replace(/[*`]/g, "").slice(0, 90)}</option>
                ))}
              </NativeSelect>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="grid gap-1.5">
              <Label htmlFor="lq-total">Feitas</Label>
              <Input id="lq-total" inputMode="numeric" type="number" min={1} max={500} required value={total} onChange={(e) => setTotal(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="lq-correct">Acertos</Label>
              <Input id="lq-correct" inputMode="numeric" type="number" min={0} max={500} required value={correct} onChange={(e) => setCorrect(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="lq-date">Dia</Label>
              <Input id="lq-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="lq-source">Fonte <span className="font-normal text-muted-foreground">(opcional)</span></Label>
            <Input id="lq-source" placeholder="Ex.: Qconcursos, PCI – TRT 2022" value={source} onChange={(e) => setSource(e.target.value)} />
          </div>

          {message && <p role="alert" className="text-sm font-semibold text-destructive">{message}</p>}
          <DialogFooter>
            <Button type="submit" disabled={pending}>{pending ? "Salvando…" : "Registrar questões"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
