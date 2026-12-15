import type { Metadata } from "next";
import { getTasks } from "@/lib/data";
import { isoDay } from "@/lib/rules";
import { requireUser } from "@/lib/session";
import { SubPage } from "../_components/sub-page";
import { TaskList } from "../_components/task-list";

export const metadata: Metadata = { title: "Tarefas" };

export default function TasksPage() {
  return (
    <SubPage title="Tarefas">
      <Tasks />
    </SubPage>
  );
}

async function Tasks() {
  const user = await requireUser();
  return <TaskList tasks={await getTasks(user.id)} today={isoDay()} />;
}
