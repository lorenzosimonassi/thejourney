import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Plus } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { getModuleDetail, getModuleOptions, type ModuleDetail } from "@/lib/data";
import { CHECKLIST_MARKER } from "@/lib/content/parse";
import { Markdown, InlineMarkdown } from "@/components/markdown";
import { ModuleTag } from "@/components/module-tag";
import { ProgressBar } from "@/components/progress-bar";
import { LogQuestionsDialog } from "@/components/log-questions-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TopicChecklist } from "../_components/topic-checklist";

export async function generateMetadata({ params }: PageProps<"/modulos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = await db.module.findUnique({ where: { slug }, select: { code: true, name: true } });
  return { title: m ? `${m.code} ${m.name}` : "Módulo" };
}

export default function ModulePage({ params }: PageProps<"/modulos/[slug]">) {
  return (
    <div className="grid gap-6">
      <Link href="/modulos" className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-primary hover:underline">
        <ChevronLeft className="size-4" aria-hidden /> Módulos
      </Link>
      <Suspense fallback={<ModuleSkeleton />}>
        <ModuleView params={params} />
      </Suspense>
    </div>
  );
}

async function ModuleView({ params }: { params: PageProps<"/modulos/[slug]">["params"] }) {
  const [{ slug }, user] = await Promise.all([params, requireUser()]);
  const [m, options] = await Promise.all([getModuleDetail(slug, user.id), getModuleOptions()]);
  if (!m) notFound();

  const done = m.topics.filter((t) => t.checked).length;
  const pct = m.topics.length ? done / m.topics.length : 0;
  const accuracy = m.totals.total ? Math.round((m.totals.correct / m.totals.total) * 100) : null;
  const [guideBefore, guideAfter = ""] = m.guideMd.split(CHECKLIST_MARKER);

  return (
    <>
      <header className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <ModuleTag code={m.code} />
            <span>{m.block === "ESPECIFICOS" ? "Conhecimentos Específicos, peso 2" : "Conhecimentos Gerais, peso 1"}</span>
            {m.examQuestions && <span>({m.examQuestions} questões na prova)</span>}
          </div>
          <h1 className="text-[28px] font-semibold leading-[1.14] tracking-[-0.28px] md:text-[32px]">{m.name}</h1>
          <p className="text-sm text-muted-foreground">Prioridade: {m.priority}</p>
        </div>
        <LogQuestionsDialog
          modules={options}
          defaultModuleId={m.id}
          trigger={
            <Button className="w-full md:w-auto">
              <Plus /> Registrar questões deste módulo
            </Button>
          }
        />
        <div className="grid gap-2 md:col-span-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span className="font-semibold">{done} de {m.topics.length} tópicos ({Math.round(pct * 100)}%)</span>
            <span className="text-muted-foreground">
              {accuracy === null ? "Nenhuma questão registrada" : `${m.totals.total} questões, ${accuracy}% de acerto`}
            </span>
          </div>
          <ProgressBar value={pct} label={`Progresso em ${m.name}`} />
        </div>
      </header>

      <Tabs defaultValue="guia" className="gap-6">
        <TabsList variant="line" className="h-auto w-full justify-start gap-1 overflow-x-auto border-b border-hairline p-0">
          <Tab value="guia">Guia</Tab>
          <Tab value="resumos">Resumos</Tab>
          <Tab value="anotacoes">Minhas anotações{m.notes.length > 0 && ` (${m.notes.length})`}</Tab>
          <Tab value="questoes">Questões{m.logs.length > 0 && ` (${m.totals.total})`}</Tab>
        </TabsList>

        <TabsContent value="guia" className="grid gap-8 text-base">
          {guideBefore.trim() && <Markdown>{guideBefore}</Markdown>}
          <TopicChecklist
            sections={m.sections}
            weight={m.weight}
            topics={m.topics.map((t) => ({ id: t.id, text: t.text, sectionId: t.sectionId, parentId: t.parentId, checked: t.checked }))}
          />
          {guideAfter.trim() && <Markdown>{guideAfter}</Markdown>}
        </TabsContent>

        <TabsContent value="resumos" className="text-base">
          {m.summaryMd.trim() ? <Markdown>{m.summaryMd}</Markdown> : <Empty>Este módulo ainda não tem resumos no repositório.</Empty>}
        </TabsContent>

        <TabsContent value="anotacoes" className="text-base">
          <NotesTab notes={m.notes} />
        </TabsContent>

        <TabsContent value="questoes" className="text-base">
          <QuestionsTab logs={m.logs} openErrors={m.openErrors} />
        </TabsContent>
      </Tabs>
    </>
  );
}

function Tab({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <TabsTrigger
      value={value}
      className="h-11 flex-none px-3 text-base font-semibold text-muted-foreground after:bg-primary data-active:text-primary"
    >
      {children}
    </TabsTrigger>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="max-w-xl rounded-2xl border border-dashed border-hairline p-6 text-muted-foreground">{children}</p>;
}

function NotesTab({ notes }: { notes: ModuleDetail["notes"] }) {
  if (notes.length === 0) {
    return <Empty>Suas anotações ligadas a este módulo aparecem aqui. Você vai criá-las no Mundinho.</Empty>;
  }
  return (
    <ul className="grid gap-4">
      {notes.map((n) => (
        <li key={n.id} className="rounded-2xl border border-hairline p-5">
          <h3 className="text-base font-semibold">{n.title}</h3>
          {n.topic && (
            <p className="mt-0.5 text-sm text-muted-foreground">
              Tópico: <InlineMarkdown>{n.topic.text}</InlineMarkdown>
            </p>
          )}
          {n.bodyMd.trim() && <Markdown className="mt-3">{n.bodyMd}</Markdown>}
        </li>
      ))}
    </ul>
  );
}

function QuestionsTab({ logs, openErrors }: { logs: ModuleDetail["logs"]; openErrors: number }) {
  if (logs.length === 0) {
    return <Empty>Nenhuma questão registrada neste módulo. Depois de resolver questões, use o botão Registrar questões deste módulo.</Empty>;
  }
  return (
    <div className="grid max-w-3xl gap-4">
      {openErrors > 0 && (
        <p className="text-sm">
          Você tem <strong className="font-semibold">{openErrors} {openErrors === 1 ? "erro" : "erros"}</strong> deste módulo para revisar no caderno de erros.
        </p>
      )}
      <ul className="divide-y divide-hairline border-y border-hairline">
        {logs.map((l) => {
          const pct = Math.round((l.correct / l.total) * 100);
          return (
            <li key={l.id} className="grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 py-3">
              <span className="text-sm tabular-nums text-muted-foreground">
                {l.date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "UTC" })}
              </span>
              <span className="min-w-0 text-[15px]">
                {l.topic ? <InlineMarkdown>{l.topic.text.slice(0, 120)}</InlineMarkdown> : "Módulo inteiro"}
                {l.source && <span className="text-muted-foreground"> ({l.source})</span>}
                {l._count.errors > 0 && (
                  <span className="text-muted-foreground"> · {l._count.errors} {l._count.errors === 1 ? "erro anotado" : "erros anotados"}</span>
                )}
              </span>
              <span className="text-sm font-semibold tabular-nums">
                {l.correct}/{l.total} <span className={pct >= 70 ? "text-success" : pct < 60 ? "text-warning" : "text-muted-foreground"}>{pct}%</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ModuleSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Carregando módulo">
      <Skeleton className="h-5 w-64" />
      <Skeleton className="h-9 w-full max-w-lg" />
      <Skeleton className="h-2 w-full" />
      <Skeleton className="h-11 w-full max-w-md" />
      <Skeleton className="h-96 w-full rounded-2xl" />
    </div>
  );
}
