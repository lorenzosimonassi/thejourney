"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { saveNote } from "@/app/actions";
import { NativeSelect } from "@/components/native-select";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { MundinhoData } from "@/lib/data";

type Note = MundinhoData["notes"][number];
type Modules = MundinhoData["modules"];

export function NoteDialog({ note, modules, trigger }: { note?: Note; modules: Modules; trigger: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [dirty, setDirty] = useState(false);
  // Com texto não salvo, só fecha por Cancelar ou pelo X: clique fora e Esc não descartam nada.
  const keepOpen = (e: Event) => {
    if (dirty) e.preventDefault();
  };
  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); setDirty(false); }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-2xl" onInteractOutside={keepOpen} onEscapeKeyDown={keepOpen}>
        <DialogHeader>
          <DialogTitle>{note ? "Editar anotação" : "Nova anotação"}</DialogTitle>
          <DialogDescription>Aceita Markdown: **negrito**, listas, tabelas e blocos de código.</DialogDescription>
        </DialogHeader>
        <NoteForm note={note} modules={modules} onDirty={() => setDirty(true)} onSaved={() => { setDirty(false); setOpen(false); }} />
      </DialogContent>
    </Dialog>
  );
}

function NoteForm({ note, modules, onDirty, onSaved }: { note?: Note; modules: Modules; onDirty: () => void; onSaved: () => void }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [moduleId, setModuleId] = useState(note?.moduleId ?? "");
  const [topicId, setTopicId] = useState(note?.topicId ?? "");
  const topics = modules.find((m) => m.id === moduleId)?.topics ?? [];

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    start(async () => {
      const r = await saveNote({
        id: note?.id,
        title: String(fd.get("title") ?? ""),
        bodyMd: String(fd.get("bodyMd") ?? ""),
        moduleId: moduleId || null,
        topicId: topicId || null,
      });
      if (!r.ok) {
        setMessage(r.error);
        return;
      }
      toast.success("Anotação salva");
      onSaved();
    });
  }

  return (
    <form onSubmit={submit} onChange={onDirty} className="grid gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="no-title">Título</Label>
        <Input id="no-title" name="title" required maxLength={160} defaultValue={note?.title} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="no-body">Texto</Label>
        <Textarea id="no-body" name="bodyMd" maxLength={50000} defaultValue={note?.bodyMd} className="max-h-[50dvh] min-h-48" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor="no-module">Módulo <span className="font-normal text-muted-foreground">(opcional)</span></Label>
          <NativeSelect id="no-module" value={moduleId} onChange={(e) => { setModuleId(e.target.value); setTopicId(""); }}>
            <option value="">Nenhum</option>
            {modules.map((m) => <option key={m.id} value={m.id}>{m.code} · {m.name}</option>)}
          </NativeSelect>
        </div>
        {topics.length > 0 && (
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor="no-topic">Tópico <span className="font-normal text-muted-foreground">(opcional)</span></Label>
            <NativeSelect id="no-topic" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
              <option value="">Módulo inteiro</option>
              {topics.map((t) => <option key={t.id} value={t.id}>{t.text.replace(/[*`]/g, "").slice(0, 90)}</option>)}
            </NativeSelect>
          </div>
        )}
      </div>
      {message && <p role="alert" className="text-sm font-semibold text-destructive">{message}</p>}
      <DialogFooter>
        <DialogClose asChild><Button type="button" variant="outline">Cancelar</Button></DialogClose>
        <Button type="submit" disabled={pending}>{pending ? "Salvando…" : "Salvar"}</Button>
      </DialogFooter>
    </form>
  );
}
