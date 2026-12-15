"use client";

import { useOptimistic, useTransition } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { toggleTopic } from "@/app/actions";
import { Checkbox } from "@/components/ui/checkbox";
import { InlineMarkdown } from "@/components/markdown";
import { cn } from "@/lib/utils";

export interface ChecklistTopic {
  id: string;
  text: string;
  sectionId: string | null;
  parentId: string | null;
  checked: boolean;
  /** Aula do tópico, quando existe. */
  href?: string;
}

/** O edital verticalizado do módulo, com cada tópico marcável. */
export function TopicChecklist({
  sections,
  topics,
  weight,
}: {
  sections: { id: string; title: string }[];
  topics: ChecklistTopic[];
  weight: number;
}) {
  const [checked, setChecked] = useOptimistic(
    new Set(topics.filter((t) => t.checked).map((t) => t.id)),
    (state: Set<string>, { id, value }: { id: string; value: boolean }) => {
      const next = new Set(state);
      if (value) next.add(id);
      else next.delete(id);
      return next;
    },
  );
  const [, start] = useTransition();

  function toggle(id: string, value: boolean) {
    start(async () => {
      setChecked({ id, value });
      const r = await toggleTopic(id, value);
      if (!r.ok) toast.error(r.error);
      else if (value) toast.success("Tópico marcado", { description: `+${10 * weight} XP` });
    });
  }

  const children = (parentId: string) => topics.filter((t) => t.parentId === parentId);
  const groups = [
    { id: null as string | null, title: null as string | null },
    ...sections.map((s) => ({ id: s.id, title: s.title })),
  ]
    .map((g) => ({ ...g, items: topics.filter((t) => t.sectionId === g.id && !t.parentId) }))
    .filter((g) => g.items.length > 0);

  const total = topics.length;
  const done = topics.filter((t) => checked.has(t.id)).length;

  return (
    <section aria-labelledby="checklist-title" className="rounded-2xl border-2 border-hairline p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="checklist-title" className="text-2xl font-bold">Edital verticalizado</h2>
        <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
          {done} de {total} tópicos estudados
        </p>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Marque o tópico quando tiver estudado a teoria e feito questões sobre ele.</p>
      <div className="mt-4 grid grid-cols-1 items-start gap-x-12 gap-y-6 2xl:grid-cols-2">
        {groups.map((g) => {
          const ids = topics.filter((t) => t.sectionId === g.id).map((t) => t.id);
          const gDone = ids.filter((id) => checked.has(id)).length;
          return (
            <div key={g.id ?? "geral"}>
              {g.title && (
                <h3 className="flex items-baseline justify-between gap-3 border-b-2 border-hairline pb-3 text-xl font-bold">
                  {g.title}
                  <span className="shrink-0 text-base font-medium tabular-nums text-muted-foreground">{gDone}/{ids.length}</span>
                </h3>
              )}
              <ul className="divide-y divide-hairline/70">
                {g.items.map((t) => <Item key={t.id} t={t} checked={checked} toggle={toggle} childrenOf={children} />)}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Item({
  t,
  nested = false,
  checked,
  toggle,
  childrenOf,
}: {
  t: ChecklistTopic;
  nested?: boolean;
  checked: Set<string>;
  toggle: (id: string, value: boolean) => void;
  childrenOf: (id: string) => ChecklistTopic[];
}) {
  const id = `topic-${t.id}`;
  const isChecked = checked.has(t.id);
  const kids = childrenOf(t.id);
  return (
    <li className={cn(nested ? "py-2.5" : "py-3.5")}>
      <div className="flex items-start gap-4">
        <Checkbox id={id} checked={isChecked} onCheckedChange={(v) => toggle(t.id, v === true)} />
        <label htmlFor={id} className={cn("min-w-0 cursor-pointer pt-0.5 leading-snug [overflow-wrap:anywhere]", isChecked && "text-muted-foreground")}>
          <InlineMarkdown>{t.text}</InlineMarkdown>
        </label>
        {t.href && (
          <Link
            href={t.href}
            className="ml-auto inline-flex min-h-10 shrink-0 items-center rounded-xl border-2 border-hairline px-3 text-sm font-bold hover:bg-surface"
          >
            Aula<span className="sr-only">: {t.text.replace(/[*_`]/g, "")}</span>
          </Link>
        )}
      </div>
      {kids.length > 0 && (
        <ul className="ml-6 mt-1 sm:ml-12">
          {kids.map((k) => (
            <Item key={k.id} t={k} nested checked={checked} toggle={toggle} childrenOf={childrenOf} />
          ))}
        </ul>
      )}
    </li>
  );
}
