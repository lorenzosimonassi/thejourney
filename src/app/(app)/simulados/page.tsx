import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/session";
import { getMockExamsPage } from "@/lib/data";
import { isoDay, PASS_SCORE } from "@/lib/rules";
import { Skeleton } from "@/components/ui/skeleton";
import { LogMockDialog } from "./_components/log-mock-dialog";
import { MockList } from "./_components/mock-list";
import { formatDay, formatScore } from "@/lib/format";

export const metadata: Metadata = { title: "Simulados" };

export default function MockExamsPage() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-6">
      <h1 className="text-[28px] font-semibold leading-[1.14] tracking-[-0.28px]">Simulados</h1>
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
        <p className="tabular-nums text-muted-foreground">
          {best !== null && `Melhor nota ${formatScore(best)}. `}Mínimo do edital: {formatScore(PASS_SCORE)}.
        </p>
        <LogMockDialog today={isoDay()} next={upcoming[0]?.name ?? ""} />
      </div>

      {exams.length > 0 && (
        <section>
          <h2 className="pb-2 text-sm font-semibold text-muted-foreground">Resultados</h2>
          <MockList exams={exams} />
        </section>
      )}

      {upcoming.length > 0 && (
        <section>
          <h2 className="pb-2 text-sm font-semibold text-muted-foreground">Próximos no plano</h2>
          <ul className="divide-y divide-hairline border-t border-hairline">
            {upcoming.map((u) => (
              <li key={u.name} className="flex items-baseline justify-between gap-4 py-3">
                <span>
                  {u.name}
                  {u.day && <span className="ml-2 text-sm text-muted-foreground">{formatDay(u.day)}</span>}
                </span>
                <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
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
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
