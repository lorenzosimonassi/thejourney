import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/session";
import { getModulesWithProgress, getQuestionStatsByModule } from "@/lib/data";
import { Skeleton } from "@/components/ui/skeleton";
import { ModuleGrid } from "./_components/module-grid";

export const metadata: Metadata = { title: "Módulos" };

export default function ModulesPage() {
  return (
    <div className="grid gap-8">
      <div className="grid max-w-2xl gap-2">
        <h1 className="text-[28px] font-semibold leading-[1.14] tracking-[-0.28px]">Módulos do edital</h1>
        <p className="text-base text-muted-foreground">
          As 14 matérias do Banestes 2027. Específicos valem o dobro na nota: 50 questões contra 30 de Gerais.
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
