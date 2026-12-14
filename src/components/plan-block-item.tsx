"use client";

import { useOptimistic, useState, useTransition } from "react";
import Link from "next/link";
import { CalendarArrowUp, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { movePlanBlock, setPlanBlockDone } from "@/app/actions";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ModuleTag } from "@/components/module-tag";
import { cn } from "@/lib/utils";
import { addDays } from "@/lib/rules";
import type { PlanEntry } from "@/lib/data";

const KIND_LABEL: Record<string, string> = {
  PRINCIPAL: "Principal",
  SECUNDARIO: "Secundário",
  GERAIS: "Gerais",
  REVISAO: "Revisão",
  QUESTOES: "Questões",
  SIMULADO: "Simulado",
  FOLGA: "Folga",
  MARCO: "Marco",
};

function formatDay(d: string) {
  return new Date(`${d}T12:00:00Z`).toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit", timeZone: "UTC" });
}

export function PlanBlockItem({ block, compact = false }: { block: PlanEntry; compact?: boolean }) {
  const [done, setDone] = useOptimistic(block.done);
  const [, start] = useTransition();
  const [moveTo, setMoveTo] = useState(addDays(block.day, 1));
  const [open, setOpen] = useState(false);
  const checkable = block.kind !== "FOLGA" && block.kind !== "MARCO";
  const id = `pb-${block.id}`;

  function toggle(v: boolean) {
    start(async () => {
      setDone(v);
      const r = await setPlanBlockDone(block.id, v);
      if (!r.ok) toast.error(r.error);
      else if (v) toast.success("Bloco concluído", { description: "+5 XP" });
    });
  }

  function move(to: string | null) {
    start(async () => {
      const r = await movePlanBlock(block.id, to);
      if (!r.ok) toast.error(r.error);
      else toast.success(to ? `Bloco movido para ${formatDay(to)}` : "Bloco voltou para o dia original");
      setOpen(false);
    });
  }

  return (
    <li className={cn("flex items-start gap-3 py-3", block.kind === "MARCO" && "rounded-[8px] bg-primary-xsoft px-3", block.kind === "FOLGA" && "rounded-[8px] bg-surface px-3")}>
      {checkable ? (
        <Checkbox id={id} checked={done} onCheckedChange={(v) => toggle(v === true)} className="mt-0.5" />
      ) : (
        <span aria-hidden className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", block.kind === "MARCO" ? "bg-primary" : "bg-mid")} />
      )}
      <div className="min-w-0 flex-1">
        <label htmlFor={checkable ? id : undefined} className={cn("block text-[15px] leading-snug", done && "text-muted-foreground line-through decoration-mid")}>
          {block.title}
        </label>
        {!compact && block.detail && <p className="mt-0.5 text-sm text-muted-foreground">{block.detail}</p>}
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {block.module && (
            <Link href={`/modulos/${block.module.slug}`} className="hover:underline">
              <ModuleTag code={block.module.code} />
            </Link>
          )}
          <span>{KIND_LABEL[block.kind]}</span>
          {block.moved && <span>movido de {formatDay(block.originalDay)}</span>}
        </div>
      </div>
      {checkable && (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label={`Mover "${block.title}" para outro dia`}>
              <CalendarArrowUp />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="grid w-64 gap-3">
            <label className="grid gap-1.5 text-sm font-semibold">
              Mover para
              <Input type="date" value={moveTo} onChange={(e) => setMoveTo(e.target.value)} />
            </label>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => move(moveTo)} disabled={!moveTo}>Mover</Button>
              {block.moved && (
                <Button size="sm" variant="outline" onClick={() => move(null)}>
                  <Undo2 /> Dia original
                </Button>
              )}
            </div>
          </PopoverContent>
        </Popover>
      )}
    </li>
  );
}
