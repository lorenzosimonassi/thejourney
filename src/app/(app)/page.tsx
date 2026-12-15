import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { BookOpen, CalendarCheck, CalendarDays, Check, ListTodo, NotebookPen, Star, Target } from "lucide-react";
import { AddTaskForm } from "@/components/add-task-form";
import { ModuleTag } from "@/components/module-tag";
import { PageTitle } from "@/components/page-title";
import { Panel, PanelHeader } from "@/components/panel";
import { PlanBlockItem } from "@/components/plan-block-item";
import { ProgressBar } from "@/components/progress-bar";
import { TaskItem } from "@/components/task-item";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  getGoals,
  getNotes,
  getPlanForDays,
  getStats,
  getTasks,
  type GoalView,
  type NoteView,
  type PlanEntry,
  type Stats,
  type TaskView,
} from "@/lib/data";
import { journeyPosition, PLAN_WEEKS } from "@/lib/plan/plan-data";
import { addDays, dayToDate, daysUntil, EXAM_DATE, isoDay, weekStart } from "@/lib/rules";
import { requireUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import { progressText } from "./mundinho/_components/goal-progress";

export const metadata: Metadata = { title: "Mundinho" };

const PREVIEW = 3;

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <Home />
    </Suspense>
  );
}

async function Home() {
  const user = await requireUser();
  const today = isoDay();
  const monday = weekStart(today);
  const [stats, week, tasks, goals, notes] = await Promise.all([
    getStats(user.id),
    getPlanForDays(user.id, monday, addDays(monday, 6)),
    getTasks(user.id),
    getGoals(user.id),
    getNotes(user.id),
  ]);

  return (
    <div className="grid gap-8">
      <PageTitle>Oi, {user.name.split(" ")[0]}!</PageTitle>
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        <TodayPanel blocks={week.filter((b) => b.day === today)} />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <CountdownPanel today={today} />
          <LevelPanel level={stats.level} />
        </div>
        <TasksPanel tasks={tasks.filter((t) => !t.doneAt)} today={today} />
        <GoalsPanel goals={goals.filter((g) => !g.completed)} />
        <NotesPanel notes={notes} />
        <WeekPanel monday={monday} today={today} blocks={week} />
        <SyllabusPanel stats={stats} />
      </div>
    </div>
  );
}

const isStudy = (b: PlanEntry) => b.kind !== "FOLGA" && b.kind !== "MARCO";

function TodayPanel({ blocks }: { blocks: PlanEntry[] }) {
  const study = blocks.filter(isStudy);
  const done = study.filter((b) => b.done).length;
  const finished = study.length > 0 && done === study.length;
  return (
    <Panel className="lg:col-span-2">
      <PanelHeader icon={CalendarCheck} title="Estudar hoje" />
      {study.length > 0 && (
        <div className="grid gap-2 pb-2">
          <ProgressBar value={done / study.length} label="Blocos de hoje" />
          <p className="font-bold">{finished ? "Tudo feito por hoje!" : `${done} de ${study.length} feitos`}</p>
        </div>
      )}
      {blocks.length === 0 ? (
        <p className="text-muted-foreground">Nada no plano para hoje.</p>
      ) : (
        <ul className="divide-y-2 divide-hairline">
          {blocks.map((b) => <PlanBlockItem key={b.id} block={b} compact />)}
        </ul>
      )}
    </Panel>
  );
}

/** O único card preto: dias até a prova e a trilha das 10 semanas. */
function CountdownPanel({ today }: { today: string }) {
  const days = daysUntil(EXAM_DATE, today);
  const { week } = journeyPosition(today);
  return (
    <Panel className="border-ink bg-ink text-white">
      {days > 0 ? (
        <h2 className="font-bold">
          <span className="block text-6xl leading-none tabular-nums">{days}</span>
          <span className="mt-2 block text-xl">{days === 1 ? "dia para a prova" : "dias para a prova"}</span>
        </h2>
      ) : (
        <h2 className="text-4xl font-bold">{days === 0 ? "É hoje!" : "A prova passou"}</h2>
      )}
      {week >= 0 && week < PLAN_WEEKS && (
        <>
          <div aria-hidden className="mt-5 flex gap-1.5">
            {Array.from({ length: PLAN_WEEKS }, (_, i) => (
              <span key={i} className={cn("h-3 flex-1 rounded-full", i < week ? "bg-owl" : i === week ? "bg-white" : "bg-white/25")} />
            ))}
          </div>
          <p className="mt-2 text-sm font-bold">Semana {week + 1} de {PLAN_WEEKS}</p>
        </>
      )}
    </Panel>
  );
}

function LevelPanel({ level }: { level: Stats["level"] }) {
  return (
    <Panel>
      <PanelHeader icon={Star} title={`Nível ${level.level}`} />
      <ProgressBar value={level.inLevel / level.needed} label={`XP no nível ${level.level}`} />
      <p className="mt-2 tabular-nums">Faltam <strong className="font-bold">{level.toNext} XP</strong> para o nível {level.level + 1}</p>
    </Panel>
  );
}

function TasksPanel({ tasks, today }: { tasks: TaskView[]; today: string }) {
  return (
    <Panel>
      <PanelHeader icon={ListTodo} title="Tarefas" href="/mundinho/tarefas" />
      {tasks.length > 0 && (
        <ul className="mb-4 divide-y-2 divide-hairline">
          {tasks.slice(0, PREVIEW).map((t) => <TaskItem key={t.id} task={t} today={today} />)}
        </ul>
      )}
      <More count={tasks.length - PREVIEW} />
      <AddTaskForm />
    </Panel>
  );
}

function GoalsPanel({ goals }: { goals: GoalView[] }) {
  return (
    <Panel>
      <PanelHeader icon={Target} title="Metas" href="/mundinho/metas" />
      {goals.length === 0 ? (
        <EmptyCard text="Qual é sua próxima meta?" href="/mundinho/metas" action="Criar meta" />
      ) : (
        <ul className="grid gap-5">
          {goals.slice(0, PREVIEW).map((g) => (
            <li key={g.id} className="grid gap-2">
              <p className="font-bold leading-snug [overflow-wrap:anywhere]">{g.title}</p>
              <ProgressBar value={g.pct} label={`Progresso da meta ${g.title}`} />
              <p className="text-sm tabular-nums text-muted-foreground">{progressText(g)}</p>
            </li>
          ))}
        </ul>
      )}
      <More count={goals.length - PREVIEW} />
    </Panel>
  );
}

function NotesPanel({ notes }: { notes: NoteView[] }) {
  return (
    <Panel>
      <PanelHeader icon={NotebookPen} title="Anotações" href="/mundinho/anotacoes" />
      {notes.length === 0 ? (
        <EmptyCard text="Guarde aqui o que não quer esquecer." href="/mundinho/anotacoes" action="Escrever" />
      ) : (
        <ul className="divide-y-2 divide-hairline">
          {notes.slice(0, PREVIEW).map((n) => (
            <li key={n.id}>
              <Link href="/mundinho/anotacoes" className="flex items-center gap-3 rounded-xl py-4 font-bold hover:bg-surface">
                {n.moduleCode && <ModuleTag code={n.moduleCode} className="shrink-0" />}
                <span className="min-w-0 truncate">{n.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <More count={notes.length - PREVIEW} />
    </Panel>
  );
}

const weekdayFormat = new Intl.DateTimeFormat("pt-BR", { weekday: "short", timeZone: "UTC" });

/** Um círculo por dia: verde com check quando todos os blocos foram feitos, preto no dia de hoje. */
function WeekPanel({ monday, today, blocks }: { monday: string; today: string; blocks: PlanEntry[] }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  return (
    <Panel className="lg:col-span-2">
      <PanelHeader icon={CalendarDays} title="Minha semana" href="/mundinho/semana" />
      <ol className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const study = blocks.filter((b) => b.day === day && isStudy(b));
          const complete = study.length > 0 && study.every((b) => b.done);
          const isToday = day === today;
          return (
            <li key={day} aria-current={isToday ? "date" : undefined} className="grid justify-items-center gap-2">
              <span className={cn("text-sm", isToday ? "font-bold" : "text-muted-foreground")}>
                {weekdayFormat.format(dayToDate(day)).replace(".", "")}
              </span>
              <span
                className={cn(
                  "grid size-10 place-items-center rounded-full text-base font-bold tabular-nums sm:size-14 sm:text-xl",
                  complete ? "bg-owl text-ink" : isToday ? "bg-ink text-white" : "bg-surface text-ink",
                )}
              >
                {complete ? <Check className="size-6 stroke-[4]" aria-hidden /> : Number(day.slice(8))}
                {complete && <span className="sr-only">{Number(day.slice(8))}, tudo feito</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}

function SyllabusPanel({ stats }: { stats: Stats }) {
  const pct = Math.round(stats.progress * 100);
  return (
    <Panel>
      <PanelHeader icon={BookOpen} title="Edital" href="/modulos" linkLabel="Estudar" />
      <p className="mb-3 text-5xl font-bold leading-none tabular-nums">{pct}%</p>
      <ProgressBar value={stats.progress} label={`Progresso no edital: ${pct}%`} />
      <p className="mt-2 tabular-nums text-muted-foreground">{stats.topicsDone} de {stats.topicsTotal} tópicos</p>
    </Panel>
  );
}

function EmptyCard({ text, href, action }: { text: string; href: string; action: string }) {
  return (
    <div className="grid justify-items-start gap-4">
      <p className="text-muted-foreground">{text}</p>
      <Button asChild variant="outline"><Link href={href}>{action}</Link></Button>
    </div>
  );
}

function More({ count }: { count: number }) {
  if (count <= 0) return null;
  return <p className="py-3 text-sm font-bold text-muted-foreground">e mais {count}</p>;
}

function HomeSkeleton() {
  return (
    <div className="grid gap-8" aria-busy="true" aria-label="Carregando">
      <Skeleton className="h-14 w-64 rounded-2xl" />
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        <Skeleton className="h-[480px] rounded-2xl lg:col-span-2" />
        <div className="grid gap-5">
          <Skeleton className="h-56 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
        </div>
        {Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-56 rounded-2xl" />)}
      </div>
    </div>
  );
}
