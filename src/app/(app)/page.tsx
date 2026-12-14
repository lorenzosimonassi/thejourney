import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/session";
import { getPlanForDays, getStats, getTasksForDays } from "@/lib/data";
import { daysUntil, EXAM_DATE, isoDay } from "@/lib/rules";
import { journeyPosition } from "@/lib/plan/plan-data";
import { Skeleton } from "@/components/ui/skeleton";
import { JourneyCard } from "./_home/journey-card";
import { TodayCard } from "./_home/today-card";
import { ProgressSection } from "./_home/progress-section";

export const metadata: Metadata = { title: "Hoje" };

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
  const [stats, blocks, tasks] = await Promise.all([
    getStats(user.id),
    getPlanForDays(user.id, today, today),
    getTasksForDays(user.id, today, today),
  ]);
  const pos = journeyPosition(today);

  return (
    <div className="grid gap-12">
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <JourneyCard daysLeft={daysUntil(EXAM_DATE, today)} {...pos} stats={stats} />
        <TodayCard today={today} blocks={blocks} tasks={tasks} />
      </div>
      <ProgressSection stats={stats} />
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div className="grid gap-12" aria-busy="true" aria-label="Carregando">
      <div className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-[380px] rounded-2xl" />
        <Skeleton className="h-[380px] rounded-2xl" />
      </div>
      <div className="grid gap-3">
        <Skeleton className="h-6 w-56" />
        <Skeleton className="h-2 w-full max-w-xl" />
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    </div>
  );
}
