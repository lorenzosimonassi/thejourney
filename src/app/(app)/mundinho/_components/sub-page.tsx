import { Suspense } from "react";
import { PageTitle } from "@/components/page-title";
import { Skeleton } from "@/components/ui/skeleton";

/** Moldura das páginas abertas a partir dos cards do mundinho. */
export function SubPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid w-full grid-cols-1 gap-8">
      <PageTitle back={{ href: "/", label: "Mundinho" }}>{title}</PageTitle>
      <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" aria-label="Carregando" />}>{children}</Suspense>
    </div>
  );
}
