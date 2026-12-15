"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { addError } from "@/app/actions";
import { NativeSelect } from "@/components/native-select";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { QuestionsPageData } from "@/lib/data";
import { XP } from "@/lib/rules";

export function AddErrorDialog({ modules, defaultModuleId }: { modules: QuestionsPageData["modules"]; defaultModuleId: string }) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    start(async () => {
      const r = await addError({
        moduleId: String(fd.get("moduleId") ?? ""),
        subject: String(fd.get("subject") ?? ""),
        rule: String(fd.get("rule") ?? ""),
      });
      if (!r.ok) {
        setMessage(r.error);
        return;
      }
      toast.success(`Erro anotado · +${XP.errorEntry} XP`);
      setOpen(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); setMessage(null); }}>
      <DialogTrigger asChild>
        <Button variant="outline" className="justify-self-start"><Plus /> Anotar erro</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Anotar erro</DialogTitle>
          <DialogDescription>Escreva a regra que faria você acertar da próxima vez.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="ae-module">Módulo</Label>
            <NativeSelect id="ae-module" name="moduleId" required defaultValue={defaultModuleId}>
              <option value="" disabled>Escolha…</option>
              {modules.map((m) => (
                <option key={m.id} value={m.id}>{m.code} · {m.name}</option>
              ))}
            </NativeSelect>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ae-subject">Assunto</Label>
            <Input id="ae-subject" name="subject" required maxLength={120} placeholder="Ex.: OAuth × OIDC" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ae-rule">Regra</Label>
            <Textarea id="ae-rule" name="rule" required maxLength={400} placeholder="Ex.: OAuth 2.0 é autorização; OIDC é autenticação sobre o OAuth" />
          </div>
          {message && <p role="alert" className="text-sm font-semibold text-destructive">{message}</p>}
          <DialogFooter>
            <Button type="submit" disabled={pending}>{pending ? "Salvando…" : "Anotar erro"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
