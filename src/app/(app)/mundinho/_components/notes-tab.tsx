"use client";

import { useState } from "react";
import { ChevronDown, Pencil, Plus } from "lucide-react";
import { deleteNote } from "@/app/actions";
import { ConfirmDelete } from "@/components/confirm-delete";
import { InlineMarkdown, Markdown } from "@/components/markdown";
import { ModuleTag } from "@/components/module-tag";
import { Button } from "@/components/ui/button";
import type { MundinhoData } from "@/lib/data";
import { formatDay } from "@/lib/format";
import { cn } from "@/lib/utils";
import { NoteDialog } from "./note-dialog";

type Note = MundinhoData["notes"][number];

export function NotesTab({ notes, modules }: { notes: Note[]; modules: MundinhoData["modules"] }) {
  return (
    <div className="grid gap-4">
      <NoteDialog
        modules={modules}
        trigger={<Button variant="outline" className="justify-self-start"><Plus /> Nova anotação</Button>}
      />
      {notes.length === 0 ? (
        <p className="py-4 text-muted-foreground">Nenhuma anotação ainda. Se ligar uma a um módulo, ela aparece também na página dele.</p>
      ) : (
        <ul className="divide-y divide-hairline border-t border-hairline">
          {notes.map((n) => <NoteRow key={n.id} note={n} modules={modules} />)}
        </ul>
      )}
    </div>
  );
}

function NoteRow({ note: n, modules }: { note: Note; modules: MundinhoData["modules"] }) {
  const [open, setOpen] = useState(false);
  const bodyId = `note-${n.id}`;
  return (
    <li className="py-1">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={open ? bodyId : undefined}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center gap-3 rounded-[8px] py-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {n.moduleCode && <ModuleTag code={n.moduleCode} className="shrink-0" />}
          <span className="min-w-0 flex-1 font-semibold leading-snug [overflow-wrap:anywhere]">{n.title}</span>
          <span className="shrink-0 text-sm text-muted-foreground">{formatDay(n.updatedDay)}</span>
          <ChevronDown aria-hidden className={cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
        </button>
      </h3>
      {open && (
        <div id={bodyId} className="grid gap-3 pb-4">
          {n.topic && (
            <p className="text-sm text-muted-foreground">Tópico: <InlineMarkdown>{n.topic}</InlineMarkdown></p>
          )}
          {n.bodyMd.trim() ? <Markdown>{n.bodyMd}</Markdown> : <p className="text-muted-foreground">Sem texto.</p>}
          <div className="flex items-center gap-1">
            <NoteDialog
              note={n}
              modules={modules}
              trigger={<Button variant="outline" size="sm"><Pencil /> Editar</Button>}
            />
            <ConfirmDelete
              label={`Apagar anotação "${n.title}"`}
              title="Apagar esta anotação?"
              description="O texto será perdido."
              action={() => deleteNote(n.id)}
            />
          </div>
        </div>
      )}
    </li>
  );
}
