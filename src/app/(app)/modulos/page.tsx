import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/session";
import { getModulesWithProgress, getQuestionStatsByModule } from "@/lib/data";
import { PageTitle } from "@/components/page-title";
import { Skeleton } from "@/components/ui/skeleton";
import { ModuleGrid } from "./_components/module-grid";

export const metadata: Metadata = { title: "Módulos" };

export default function ModulesPage() {
  return (
    <div className="grid gap-8">
      <div className="grid max-w-2xl gap-2">
        <PageTitle>Módulos</PageTitle>
        <p className="text-lg text-muted-foreground">
          Escolha uma matéria. Específicos valem o dobro na prova.
        </p>
      </div>
      <Suspense fallback={<GridSkeleton />}>
        <Modules />
      </Suspense>
    </div>
  );
}

async function Modules() {
  const user = await requireUser();
  const [modules, qstats] = await Promise.all([getModulesWithProgress(user.id), getQuestionStatsByModule(user.id)]);
  const data = modules.map((m) => ({
    id: m.id,
    code: m.code,
    slug: m.slug,
    name: m.name,
    block: m.block,
    weight: m.weight,
    priority: m.priority,
    examQuestions: m.examQuestions,
    total: m.total,
    done: m.done,
    questions: qstats.get(m.id)?.total ?? 0,
    correct: qstats.get(m.id)?.correct ?? 0,
  }));
  return <ModuleGrid modules={data} />;
}

function GridSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Carregando módulos">
      <div className="flex gap-2">
        {[64, 96, 72, 150].map((w) => <Skeleton key={w} className="h-9 rounded-full" style={{ width: w }} />)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-52 rounded-2xl" />)}
      </div>
    </div>
  );
}
