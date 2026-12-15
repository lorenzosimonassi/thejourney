"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Check, ListTree } from "lucide-react";
import type { LessonNavItem } from "@/lib/data";
import BranchedMenu from "@/components/BranchedMenu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface Props {
  moduleSlug: string;
  code: string;
  lessons: LessonNavItem[];
}

function DoneMark({ done }: { done: boolean }) {
  return (
    <span className={cn("grid size-5 place-items-center rounded-full border-2", done ? "border-owl bg-owl text-on-owl" : "border-mid")}>
      {done && <Check className="size-3.5 stroke-[4]" />}
    </span>
  );
}

function Menu({ moduleSlug, code, lessons, onPicked }: Props & { onPicked?: () => void }) {
  const router = useRouter();
  const current = usePathname().split("/")[3] ?? "";
  const sections = [...new Set(lessons.map((l) => l.section))];
  const items = sections.map((label) => ({
    label,
    children: lessons
      .filter((l) => l.section === label)
      .map((l) => ({ value: l.slug, label: l.menuLabel, icon: <DoneMark done={l.done} /> })),
  }));
  const currentSection = sections.indexOf(lessons.find((l) => l.slug === current)?.section ?? "");
  const done = lessons.filter((l) => l.done).length;

  return (
    <div className="grid gap-4">
      <Link
        href={`/modulos/${moduleSlug}`}
        onClick={onPicked}
        aria-current={current ? undefined : "page"}
        className={cn("rounded-2xl border-2 p-4 hover:bg-surface", current ? "border-hairline" : "border-ink")}
      >
        <span className="block text-lg font-bold leading-tight">Módulo {code}</span>
        <span className="block text-sm text-muted-foreground">{done} de {lessons.length} conteúdos entendidos</span>
      </Link>
      <BranchedMenu
        items={items}
        defaultOpen={currentSection >= 0 ? [currentSection] : [0]}
        // Na visão geral nenhuma aula está aberta; o espaço evita que o menu marque a primeira.
        defaultActive={current || " "}
        onSelect={(slug) => {
          onPicked?.();
          if (slug !== current) router.push(`/modulos/${moduleSlug}/${slug}`);
        }}
        color="var(--tj-ink)"
        accentColor="var(--tj-ink)"
        lineColor="var(--tj-hairline)"
        width={270}
        fontSize={15}
        rowHeight={38}
        className="[&_button:focus-visible]:rounded-[4px] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-primary"
      />
    </div>
  );
}

/** Conteúdos do módulo aberto: fixo ao lado no computador, em painel lateral no celular. */
export function LessonMenu(props: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside aria-label="Conteúdos do módulo" className="hidden lg:block">
        <div className="sticky top-22 max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain pb-4">
          <Menu {...props} />
        </div>
      </aside>
      <div className="lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline">
              <ListTree /> Conteúdos
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[340px] max-w-[92vw] overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Conteúdos do módulo</SheetTitle>
              <SheetDescription>Escolha a aula para estudar.</SheetDescription>
            </SheetHeader>
            <div className="px-4 pb-6">
              <Menu {...props} onPicked={() => setOpen(false)} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
