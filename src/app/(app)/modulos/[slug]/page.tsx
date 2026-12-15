import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { deleteQuestionLog } from "@/app/actions";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { getLessonNav, getModuleDetail, getModuleOptions, type ModuleDetail } from "@/lib/data";
import { CHECKLIST_MARKER } from "@/lib/content/parse";
import { Markdown, InlineMarkdown } from "@/components/markdown";
import { ConfirmDelete } from "@/components/confirm-delete";
import { LineTab, LineTabsList } from "@/components/line-tab";
import { ModuleTag } from "@/components/module-tag";
import { ProgressBar } from "@/components/progress-bar";
import { LogQuestionsDialog } from "@/components/log-questions-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { SummaryView } from "../_components/summary-view";
import { TopicChecklist } from "../_components/topic-checklist";

export async function generateMetadata({ params }: PageProps<"/modulos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = await db.module.findUnique({ where: { slug }, select: { code: true, name: true } });
  return { title: m ? `${m.code} ${m.name}` : "Módulo" };
}

export default function ModulePage({ params }: PageProps<"/modulos/[slug]">) {
  return (
    <div className="grid grid-cols-1 gap-6">
      <Link href="/" className="-ml-3 inline-flex h-12 w-fit items-center gap-2 rounded-xl px-3 font-bold hover:bg-surface">
        <ArrowLeft className="size-6" aria-hidden /> Módulos
      </Link>
      <Suspense fallback={<ModuleSkeleton />}>
        <ModuleView params={params} />
      </Suspense>
    </div>
  );
}

async function ModuleView({ params }: { params: PageProps<"/modulos/[slug]">["params"] }) {
  const [{ slug }, user] = await Promise.all([params, requireUser()]);
  const [m, options, nav] = await Promise.all([getModuleDetail(slug, user.id), getModuleOptions(), getLessonNav(slug, user.id)]);
  if (!m) notFound();

  const done = m.topics.filter((t) => t.checked).length;
  const pct = m.topics.length ? done / m.topics.length : 0;
  const accuracy = m.totals.total ? Math.round((m.totals.correct / m.totals.total) * 100) : null;
  const lessons = nav?.lessons ?? [];
  const nextLesson = lessons.find((l) => !l.done) ?? lessons[0];
  const lessonHref = new Map(lessons.map((l) => [l.topicId, `/modulos/${slug}/${l.slug}`]));
  const [guideBefore, guideAfter = ""] = m.guideMd.split(CHECKLIST_MARKER);

  return (
    <>
      <header className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <ModuleTag code={m.code} />
            <span>{m.block === "ESPECIFICOS" ? "Conhecimentos Específicos, peso 2" : "Conhecimentos Gerais, peso 1"}</span>
            {m.examQuestions && <span>({m.examQuestions} questões na prova)</span>}
          </div>
          <h1 className="text-3xl font-bold leading-[1.15] tracking-tight [overflow-wrap:anywhere] md:text-4xl">{m.name}</h1>
          <p className="text-sm text-muted-foreground">Prioridade: {m.priority}</p>
        </div>
        <LogQuestionsDialog
          modules={options}
          defaultModuleId={m.id}
          trigger={
            <Button className="w-full md:w-auto">
              <Plus /> Registrar questões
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

      {nextLesson && (
        <Link
          href={`/modulos/${slug}/${nextLesson.slug}`}
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-panel p-5 text-white hover:bg-panel/90 md:p-6"
        >
          <span>
            <span className="block text-sm text-white/80">
              {lessons.every((l) => l.done) ? "Você entendeu todos os conteúdos. Revise desde o começo" : lessons.some((l) => l.done) ? "Continue de onde parou" : "Comece por aqui"}
            </span>
            <span className="block text-2xl font-bold leading-tight">{nextLesson.menuLabel}</span>
          </span>
          <span className="inline-flex h-12 items-center gap-2 rounded-xl bg-owl px-5 font-bold text-on-owl">
            Abrir aula <ArrowRight className="size-5" aria-hidden />
          </span>
        </Link>
      )}

      <Tabs defaultValue="guia" className="gap-6">
        <LineTabsList>
          <LineTab value="guia">Guia</LineTab>
          <LineTab value="resumos">Resumos</LineTab>
          <LineTab value="questoes">Questões{m.logs.length > 0 && ` (${m.totals.total})`}</LineTab>
        </LineTabsList>

        <TabsContent value="guia" className="grid gap-8 text-base">
          {guideBefore.trim() && <Markdown className="prose-cards">{guideBefore.replace(/\n---\s*$/, "")}</Markdown>}
          <TopicChecklist
            sections={m.sections}
            topics={m.topics.map((t) => ({ id: t.id, text: t.text, sectionId: t.sectionId, parentId: t.parentId, checked: t.checked, href: lessonHref.get(t.id) }))}
          />
          {guideAfter.trim() && <Markdown>{guideAfter}</Markdown>}
        </TabsContent>

        <TabsContent value="resumos" className="text-base">
          {m.summaryMd.trim() ? <SummaryView md={m.summaryMd} /> : <Empty>Este módulo ainda não tem resumos no repositório.</Empty>}
        </TabsContent>

        <TabsContent value="questoes" className="text-base">
          <QuestionsTab logs={m.logs} />
        </TabsContent>
      </Tabs>
    </>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="max-w-xl rounded-2xl border-2 border-dashed border-hairline p-6 text-muted-foreground">{children}</p>;
}

function QuestionsTab({ logs }: { logs: ModuleDetail["logs"] }) {
  if (logs.length === 0) {
    return <Empty>Nenhuma questão registrada neste módulo. Depois de resolver questões, use o botão Registrar questões.</Empty>;
  }
  return (
    <div className="grid gap-4">
      <ul className="divide-y-2 divide-hairline border-y-2 border-hairline">
        {logs.map((l) => {
          const pct = Math.round((l.correct / l.total) * 100);
          return (
            <li key={l.id} className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-x-4 py-3">
              <span className="text-sm tabular-nums text-muted-foreground">
                {l.date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "UTC" })}
              </span>
              <span className="min-w-0">
                {l.topic ? <InlineMarkdown>{l.topic.text.slice(0, 120)}</InlineMarkdown> : "Módulo inteiro"}
                {l.source && <span className="text-muted-foreground"> ({l.source})</span>}
              </span>
              <span className="text-lg font-bold tabular-nums">
                {l.correct}/{l.total} <span className="text-muted-foreground">{pct}%</span>
              </span>
              <ConfirmDelete
                label={`Apagar registro de ${l.correct} de ${l.total} questões`}
                title="Apagar este registro?"
                description="As questões dele saem das suas estatísticas."
                action={deleteQuestionLog.bind(null, l.id)}
              />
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
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-11 w-full max-w-md" />
      <Skeleton className="h-96 w-full rounded-2xl" />
    </div>
  );
}
