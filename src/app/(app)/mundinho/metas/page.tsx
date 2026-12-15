import type { Metadata } from "next";
import { getGoals, getModuleOptions } from "@/lib/data";
import { isoDay } from "@/lib/rules";
import { requireUser } from "@/lib/session";
import { GoalList } from "../_components/goal-list";
import { SubPage } from "../_components/sub-page";

export const metadata: Metadata = { title: "Metas" };

export default function GoalsPage() {
  return (
    <SubPage title="Metas">
      <Goals />
    </SubPage>
  );
}

async function Goals() {
  const user = await requireUser();
  const [goals, modules] = await Promise.all([getGoals(user.id), getModuleOptions()]);
  return <GoalList goals={goals} modules={modules} today={isoDay()} />;
}
