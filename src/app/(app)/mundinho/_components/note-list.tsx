"use client";

import { useState } from "react";
import { ChevronDown, Pencil, Plus } from "lucide-react";
import { deleteNote } from "@/app/actions";
import { ConfirmDelete } from "@/components/confirm-delete";
import { InlineMarkdown, Markdown } from "@/components/markdown";
import { ModuleTag } from "@/components/module-tag";
import { Button } from "@/components/ui/button";
import type { ModuleOptions, NoteView } from "@/lib/data";
import { formatDay } from "@/lib/format";
import { cn } from "@/lib/utils";
import { NoteDialog } from "./note-dialog";

export function NoteList({ notes, modules }: { notes: NoteView[]; modules: ModuleOptions }) {
  return (
    <div className="grid gap-6">
      <NoteDialog
        modules={modules}
        trigger={<Button className="justify-self-start"><Plus /> Nova anotação</Button>}
      />
      {notes.length === 0 ? (
        <p className="py-4 text-muted-foreground">Nenhuma anotação ainda. Se ligar uma a um módulo, ela aparece também na página dele.</p>
      ) : (
        <ul className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
          {notes.map((n) => <NoteRow key={n.id} note={n} modules={modules} />)}
        </ul>
      )}
    </div>
  );
}

function NoteRow({ note: n, modules }: { note: NoteView; modules: ModuleOptions }) {
  const [open, setOpen] = useState(false);
  const bodyId = `note-${n.id}`;
  return (
    <li className="rounded-2xl border-2 border-hairline">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={open ? bodyId : undefined}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center gap-3 rounded-2xl p-5 text-left"
        >
          {n.moduleCode && <ModuleTag code={n.moduleCode} className="shrink-0" />}
          <span className="min-w-0 flex-1 text-xl font-bold leading-snug [overflow-wrap:anywhere]">{n.title}</span>
          <span className="hidden shrink-0 text-sm text-muted-foreground sm:block">{formatDay(n.updatedDay)}</span>
          <ChevronDown aria-hidden className={cn("size-6 shrink-0 transition-transform", open && "rotate-180")} />
        </button>
      </h2>
      {open && (
        <div id={bodyId} className="grid gap-4 px-5 pb-5">
          {n.topic && (
            <p className="text-sm text-muted-foreground">Tópico: <InlineMarkdown>{n.topic}</InlineMarkdown></p>
          )}
          {n.bodyMd.trim() ? <Markdown>{n.bodyMd}</Markdown> : <p className="text-muted-foreground">Sem texto.</p>}
          <div className="flex items-center gap-2">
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
