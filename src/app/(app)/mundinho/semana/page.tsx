import type { Metadata } from "next";
import { getPlanForDays, getTasks } from "@/lib/data";
import { PLAN_END, PLAN_START } from "@/lib/plan/plan-data";
import { addDays, isoDay, resolveWeek } from "@/lib/rules";
import { requireUser } from "@/lib/session";
import { SubPage } from "../_components/sub-page";
import { WeekView } from "../_components/week-view";

export const metadata: Metadata = { title: "Minha semana" };

export default function WeekPage({ searchParams }: PageProps<"/mundinho/semana">) {
  return (
    <SubPage title="Minha semana">
      <Week searchParams={searchParams} />
    </SubPage>
  );
}

async function Week({ searchParams }: { searchParams: PageProps<"/mundinho/semana">["searchParams"] }) {
  const [user, { semana }] = await Promise.all([requireUser(), searchParams]);
  const today = isoDay();
  const week = resolveWeek(semana, today, PLAN_START, PLAN_END);
  const [blocks, tasks] = await Promise.all([getPlanForDays(user.id, week, addDays(week, 6)), getTasks(user.id)]);
  return <WeekView key={week} week={week} today={today} blocks={blocks} tasks={tasks} />;
}
