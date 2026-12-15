import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AddTaskForm } from "@/components/add-task-form";
import { PlanBlockItem } from "@/components/plan-block-item";
import { TaskItem } from "@/components/task-item";
import { Button } from "@/components/ui/button";
import type { MundinhoData } from "@/lib/data";
import { formatDay } from "@/lib/format";
import { PLAN_END, PLAN_START } from "@/lib/plan/plan-data";
import { addDays, dateToDay, dayToDate, weekStart } from "@/lib/rules";
import { cn } from "@/lib/utils";

const weekdayFormat = new Intl.DateTimeFormat("pt-BR", { weekday: "long", timeZone: "UTC" });

function dayTitle(day: string) {
  const w = weekdayFormat.format(dayToDate(day));
  return `${w.charAt(0).toUpperCase()}${w.slice(1)}, ${formatDay(day)}`;
}

export function WeekTab({
  week,
  today,
  blocks,
  tasks,
}: {
  week: string;
  today: string;
  blocks: MundinhoData["blocks"];
  tasks: MundinhoData["tasks"];
}) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));
  const hasToday = days.includes(today);
  return (
    <div className="grid gap-8">
      <nav aria-label="Semanas" className="flex items-center gap-1">
        <h2 className="mr-auto font-semibold">{formatDay(week)} a {formatDay(days[6])}</h2>
        {!hasToday && today >= PLAN_START && today <= PLAN_END && (
          <Button asChild variant="ghost" size="sm"><Link href="/mundinho">Semana atual</Link></Button>
        )}
        <WeekLink to={addDays(week, -7)} disabled={week <= weekStart(PLAN_START)} label="Semana anterior"><ChevronLeft /></WeekLink>
        <WeekLink to={addDays(week, 7)} disabled={week >= weekStart(PLAN_END)} label="Próxima semana"><ChevronRight /></WeekLink>
      </nav>

      {days.map((day) => {
        const dayBlocks = blocks.filter((b) => b.day === day);
        const dayTasks = tasks.filter((t) => t.dueDate && dateToDay(t.dueDate) === day);
        const isToday = day === today;
        return (
          <section key={day} aria-current={isToday ? "date" : undefined}>
            <h3 className={cn("pb-2 text-sm font-semibold", isToday ? "text-primary" : "text-muted-foreground")}>
              {isToday && "Hoje · "}{dayTitle(day)}
            </h3>
            <ul className="divide-y divide-hairline border-t border-hairline">
              {dayBlocks.map((b) => <PlanBlockItem key={b.id} block={b} compact />)}
              {dayTasks.map((t) => <TaskItem key={t.id} task={t} />)}
              {dayBlocks.length + dayTasks.length === 0 && <li className="py-3 text-sm text-muted-foreground">Dia livre</li>}
            </ul>
          </section>
        );
      })}

      <section>
        <h3 className="pb-2 text-sm font-semibold text-muted-foreground">Nova tarefa na semana</h3>
        <AddTaskForm withDate defaultDay={hasToday ? today : week} />
      </section>
    </div>
  );
}

function WeekLink({ to, disabled, label, children }: { to: string; disabled: boolean; label: string; children: React.ReactNode }) {
  if (disabled) return <Button variant="ghost" size="icon" aria-label={label} disabled>{children}</Button>;
  return (
    <Button asChild variant="ghost" size="icon">
      <Link href={`/mundinho?semana=${to}`} aria-label={label}>{children}</Link>
    </Button>
  );
}
