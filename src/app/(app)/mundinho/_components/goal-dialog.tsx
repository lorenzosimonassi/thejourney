"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { createGoal } from "@/app/actions";
import { NativeSelect } from "@/components/native-select";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { MundinhoData } from "@/lib/data";
import { XP, type GoalKind } from "@/lib/rules";

const KINDS: { value: GoalKind; label: string; target: string }[] = [
  { value: "QUESTIONS", label: "Questões registradas", target: "Quantas questões" },
  { value: "TOPICS", label: "Tópicos marcados", target: "Quantos tópicos" },
  { value: "REVIEWS", label: "Revisões de erros", target: "Quantas revisões" },
  { value: "MOCK_SCORE", label: "Nota em simulado", target: "Nota (até 10)" },
  { value: "MANUAL", label: "Outra, atualizada por mim", target: "Alvo" },
];

export function GoalDialog({ modules }: { modules: MundinhoData["modules"] }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="justify-self-start"><Plus /> Nova meta</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Nova meta</DialogTitle>
          <DialogDescription>O que você já registrou até hoje também conta. Concluir vale {XP.goal} XP.</DialogDescription>
        </DialogHeader>
        <GoalForm modules={modules} onSaved={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function GoalForm({ modules, onSaved }: { modules: MundinhoData["modules"]; onSaved: () => void }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [kind, setKind] = useState<GoalKind>("QUESTIONS");
  const isScore = kind === "MOCK_SCORE";

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const text = (k: string) => String(fd.get(k) ?? "");
    start(async () => {
      const r = await createGoal({
        title: text("title"),
        kind,
        target: Number(text("target")),
        deadline: text("deadline") || null,
        moduleId: text("moduleId") || null,
      });
      if (!r.ok) {
        setMessage(r.error);
        return;
      }
      toast.success("Meta criada");
      onSaved();
    });
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="go-title">Meta</Label>
        <Input id="go-title" name="title" required maxLength={160} placeholder="Ex.: 500 questões até o Natal" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="go-kind">O que conta</Label>
        <NativeSelect id="go-kind" value={kind} onChange={(e) => setKind(e.target.value as GoalKind)}>
          {KINDS.map((k) => <option key={k.value} value={k.value}>{k.label}</option>)}
        </NativeSelect>
      </div>
      {kind === "TOPICS" && (
        <div className="grid gap-1.5">
          <Label htmlFor="go-module">Módulo</Label>
          <NativeSelect id="go-module" name="moduleId" defaultValue="">
            <option value="">Todos os módulos</option>
            {modules.map((m) => <option key={m.id} value={m.id}>{m.code} · {m.name}</option>)}
          </NativeSelect>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="go-target">{KINDS.find((k) => k.value === kind)?.target}</Label>
          <Input
            key={isScore ? "score" : "count"}
            id="go-target"
            name="target"
            type="number"
            inputMode={isScore ? "decimal" : "numeric"}
            min={isScore ? 0.01 : 1}
            max={isScore ? 10 : 100000}
            step={isScore ? 0.01 : 1}
            required
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="go-deadline">Prazo <span className="font-normal text-muted-foreground">(opcional)</span></Label>
          <Input id="go-deadline" name="deadline" type="date" />
        </div>
      </div>
      {message && <p role="alert" className="text-sm font-semibold text-destructive">{message}</p>}
      <DialogFooter>
        <Button type="submit" disabled={pending}>{pending ? "Salvando…" : "Criar meta"}</Button>
      </DialogFooter>
    </form>
  );
}
