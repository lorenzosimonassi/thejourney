import type { Metadata } from "next";
import { Suspense } from "react";
import { LineTab, LineTabsList } from "@/components/line-tab";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { getMundinho } from "@/lib/data";
import { PLAN_END, PLAN_START } from "@/lib/plan/plan-data";
import { isoDay, resolveWeek } from "@/lib/rules";
import { requireUser } from "@/lib/session";
import { GoalsTab } from "./_components/goals-tab";
import { NotesTab } from "./_components/notes-tab";
import { TasksTab } from "./_components/tasks-tab";
import { WeekTab } from "./_components/week-tab";

export const metadata: Metadata = { title: "Mundinho" };

export default function MundinhoPage({ searchParams }: PageProps<"/mundinho">) {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-6">
      <h1 className="text-[28px] font-semibold leading-[1.14] tracking-[-0.28px]">Mundinho</h1>
      <Suspense fallback={<MundinhoSkeleton />}>
        <Mundinho searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Mundinho({ searchParams }: { searchParams: PageProps<"/mundinho">["searchParams"] }) {
  const [user, { semana }] = await Promise.all([requireUser(), searchParams]);
  const today = isoDay();
  const week = resolveWeek(semana, today, PLAN_START, PLAN_END);
  const { blocks, tasks, goals, notes, modules } = await getMundinho(user.id, week);
  return (
    <Tabs defaultValue="semana" className="gap-6">
      <LineTabsList>
        <LineTab value="semana">Semana</LineTab>
        <LineTab value="tarefas">Tarefas</LineTab>
        <LineTab value="metas">Metas</LineTab>
        <LineTab value="anotacoes">Anotações</LineTab>
      </LineTabsList>
      <TabsContent value="semana" className="text-base">
        <WeekTab key={week} week={week} today={today} blocks={blocks} tasks={tasks} />
      </TabsContent>
      <TabsContent value="tarefas" className="text-base">
        <TasksTab tasks={tasks} today={today} />
      </TabsContent>
      <TabsContent value="metas" className="text-base">
        <GoalsTab goals={goals} modules={modules} today={today} />
      </TabsContent>
      <TabsContent value="anotacoes" className="text-base">
        <NotesTab notes={notes} modules={modules} />
      </TabsContent>
    </Tabs>
  );
}

function MundinhoSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Carregando mundinho">
      <Skeleton className="h-11 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
