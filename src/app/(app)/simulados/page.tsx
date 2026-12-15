import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/session";
import { getMockExamsPage } from "@/lib/data";
import { isoDay, PASS_SCORE } from "@/lib/rules";
import { PageTitle } from "@/components/page-title";
import { Skeleton } from "@/components/ui/skeleton";
import { LogMockDialog } from "./_components/log-mock-dialog";
import { MockList } from "./_components/mock-list";
import { formatDay, formatScore } from "@/lib/format";

export const metadata: Metadata = { title: "Simulados" };

export default function MockExamsPage() {
  return (
    <div className="grid w-full grid-cols-1 gap-8">
      <PageTitle>Simulados</PageTitle>
      <Suspense fallback={<MocksSkeleton />}>
        <Mocks />
      </Suspense>
    </div>
  );
}

async function Mocks() {
  const user = await requireUser();
  const { exams, upcoming } = await getMockExamsPage(user.id);
  const best = exams.length ? Math.max(...exams.map((e) => e.score)) : null;
  return (
    <div className="grid gap-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg font-bold tabular-nums">
          {best !== null && `Melhor nota ${formatScore(best)}. `}Mínimo do edital: {formatScore(PASS_SCORE)}.
        </p>
        <LogMockDialog today={isoDay()} next={upcoming[0]?.name ?? ""} />
      </div>

      {exams.length > 0 && (
        <section>
          <h2 className="pb-3 text-2xl font-bold">Resultados</h2>
          <MockList exams={exams} />
        </section>
      )}

      {upcoming.length > 0 && (
        <section>
          <h2 className="pb-3 text-2xl font-bold">Próximos no plano</h2>
          <ul className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
            {upcoming.map((u) => (
              <li key={u.name} className="flex items-baseline justify-between gap-4 rounded-2xl border-2 border-hairline p-5">
                <span className="text-xl font-bold">
                  {u.name}
                  {u.day && <span className="block text-base font-medium text-muted-foreground">{formatDay(u.day)}</span>}
                </span>
                <span className="text-right text-base font-bold tabular-nums">
                  {u.target === null ? "Qualquer nota vale" : `Meta ${formatScore(u.target)}`}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function MocksSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Carregando simulados">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
