"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { logMockExam } from "@/app/actions";
import { NativeSelect } from "@/components/native-select";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GENERAL_TOTAL, MOCK_TARGETS, mockName, mockScore, SPECIFIC_TOTAL, XP } from "@/lib/rules";
import { formatScore } from "@/lib/format";

export function LogMockDialog({ today, next }: { today: string; next: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline"><Plus /> Registrar simulado</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Registrar simulado</DialogTitle>
          <DialogDescription>A nota sai pela fórmula do edital, com Específicos valendo o dobro.</DialogDescription>
        </DialogHeader>
        {/* O formulário desmonta ao fechar, então sempre abre limpo. */}
        <MockForm today={today} next={next} onSaved={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

/** Nota enquanto a pessoa digita; null se faltar algum campo ou passar do limite. */
function previewScore(general: string, specific: string) {
  if (general === "" || specific === "") return null;
  const g = Number(general);
  const s = Number(specific);
  const valid = Number.isInteger(g) && Number.isInteger(s) && g >= 0 && g <= GENERAL_TOTAL && s >= 0 && s <= SPECIFIC_TOTAL;
  return valid ? mockScore(g, s) : null;
}

function MockForm({ today, next, onSaved }: { today: string; next: string; onSaved: () => void }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [planned, setPlanned] = useState(next);
  const [general, setGeneral] = useState("");
  const [specific, setSpecific] = useState("");
  const score = previewScore(general, specific);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const text = (k: string) => String(fd.get(k) ?? "");
    start(async () => {
      const r = await logMockExam({
        name: mockName(planned, text("base")),
        date: text("date"),
        generalCorrect: Number(general),
        specificCorrect: Number(specific),
        durationMin: text("duration") ? Number(text("duration")) : null,
        weakPoint: text("weakPoint"),
      });
      if (!r.ok) {
        setMessage(r.error);
        return;
      }
      toast.success("Simulado registrado", {
        description: `${score === null ? "" : `Nota ${formatScore(score)} · `}+${XP.mockExam} XP`,
      });
      onSaved();
    });
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="me-planned">Simulado</Label>
          <NativeSelect id="me-planned" value={planned} onChange={(e) => setPlanned(e.target.value)}>
            {MOCK_TARGETS.map((t) => <option key={t.name} value={t.name}>{t.name}</option>)}
            <option value="">Outro</option>
          </NativeSelect>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="me-date">Dia</Label>
          <Input id="me-date" name="date" type="date" required defaultValue={today} />
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="me-base">
          Prova-base {planned && <span className="font-normal text-muted-foreground">(opcional)</span>}
        </Label>
        <Input id="me-base" name="base" required={!planned} maxLength={100} placeholder="Ex.: FCC, TRT 2022" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="me-general">Acertos em Gerais (de {GENERAL_TOTAL})</Label>
          <Input id="me-general" type="number" inputMode="numeric" min={0} max={GENERAL_TOTAL} required value={general} onChange={(e) => setGeneral(e.target.value)} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="me-specific">Em Específicos (de {SPECIFIC_TOTAL})</Label>
          <Input id="me-specific" type="number" inputMode="numeric" min={0} max={SPECIFIC_TOTAL} required value={specific} onChange={(e) => setSpecific(e.target.value)} />
        </div>
      </div>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        Nota: <span className="font-semibold tabular-nums text-ink">{score === null ? "–" : formatScore(score)}</span>
      </p>
      <div className="grid gap-1.5">
        <Label htmlFor="me-duration">Tempo em minutos <span className="font-normal text-muted-foreground">(opcional)</span></Label>
        <Input id="me-duration" name="duration" type="number" inputMode="numeric" min={1} max={600} placeholder="Ex.: 225" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="me-weak">Ponto fraco <span className="font-normal text-muted-foreground">(opcional)</span></Label>
        <Input id="me-weak" name="weakPoint" maxLength={200} placeholder="Ex.: normalização e JOINs" />
      </div>
      {message && <p role="alert" className="text-sm font-semibold text-destructive">{message}</p>}
      <DialogFooter>
        <Button type="submit" disabled={pending}>{pending ? "Salvando…" : "Registrar simulado"}</Button>
      </DialogFooter>
    </form>
  );
}
