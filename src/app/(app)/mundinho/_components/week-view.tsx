import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AddTaskForm } from "@/components/add-task-form";
import { Panel } from "@/components/panel";
import { PlanBlockItem } from "@/components/plan-block-item";
import { TaskItem } from "@/components/task-item";
import { Button } from "@/components/ui/button";
import type { PlanEntry, TaskView } from "@/lib/data";
import { formatDay } from "@/lib/format";
import { PLAN_END, PLAN_START } from "@/lib/plan/plan-data";
import { addDays, dateToDay, dayToDate, weekStart } from "@/lib/rules";
import { cn } from "@/lib/utils";

const weekdayFormat = new Intl.DateTimeFormat("pt-BR", { weekday: "long", timeZone: "UTC" });

function dayTitle(day: string) {
  const w = weekdayFormat.format(dayToDate(day));
  return `${w.charAt(0).toUpperCase()}${w.slice(1)}, ${formatDay(day)}`;
}

export function WeekView({
  week,
  today,
  blocks,
  tasks,
}: {
  week: string;
  today: string;
  blocks: PlanEntry[];
  tasks: TaskView[];
}) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));
  const hasToday = days.includes(today);
  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2 2xl:grid-cols-4">
      <nav aria-label="Semanas" className="col-span-full flex items-center gap-1">
        <h2 className="mr-auto text-xl font-bold leading-tight">{formatDay(week)} a {formatDay(days[6])}</h2>
        {!hasToday && today >= PLAN_START && today <= PLAN_END && (
          <Button asChild variant="ghost" size="sm"><Link href="/mundinho/semana">Esta semana</Link></Button>
        )}
        <WeekLink to={addDays(week, -7)} disabled={week <= weekStart(PLAN_START)} label="Semana anterior"><ChevronLeft /></WeekLink>
        <WeekLink to={addDays(week, 7)} disabled={week >= weekStart(PLAN_END)} label="Próxima semana"><ChevronRight /></WeekLink>
      </nav>

      {days.map((day) => {
        const dayBlocks = blocks.filter((b) => b.day === day);
        const dayTasks = tasks.filter((t) => t.dueDate && dateToDay(t.dueDate) === day);
        const isToday = day === today;
        return (
          <Panel key={day} className={cn(isToday && "border-ink")} aria-current={isToday ? "date" : undefined}>
            <h3 className="flex flex-wrap items-center gap-3 text-xl font-bold">
              {dayTitle(day)}
              {isToday && <span className="rounded-full bg-owl px-3 py-0.5 text-sm">Hoje</span>}
            </h3>
            <ul className="mt-1 divide-y-2 divide-hairline">
              {dayBlocks.map((b) => <PlanBlockItem key={b.id} block={b} compact />)}
              {dayTasks.map((t) => <TaskItem key={t.id} task={t} />)}
              {dayBlocks.length + dayTasks.length === 0 && <li className="py-4 text-muted-foreground">Dia livre</li>}
            </ul>
          </Panel>
        );
      })}

      <Panel>
        <h3 className="pb-4 text-xl font-bold">Nova tarefa na semana</h3>
        <AddTaskForm withDate defaultDay={hasToday ? today : week} />
      </Panel>
    </div>
  );
}

function WeekLink({ to, disabled, label, children }: { to: string; disabled: boolean; label: string; children: React.ReactNode }) {
  if (disabled) return <Button variant="ghost" size="icon" aria-label={label} disabled>{children}</Button>;
  return (
    <Button asChild variant="ghost" size="icon">
      <Link href={`/mundinho/semana?semana=${to}`} aria-label={label}>{children}</Link>
    </Button>
  );
}
