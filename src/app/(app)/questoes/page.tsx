import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/session";
import { getQuestionsPage } from "@/lib/data";
import { isoDay } from "@/lib/rules";
import { Skeleton } from "@/components/ui/skeleton";
import { QuestionsView } from "./_components/questions-view";

export const metadata: Metadata = { title: "Questões" };

export default function QuestionsPage() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-6">
      <h1 className="text-[28px] font-semibold leading-[1.14] tracking-[-0.28px]">Questões</h1>
      <Suspense fallback={<QuestionsSkeleton />}>
        <Questions />
      </Suspense>
    </div>
  );
}

async function Questions() {
  const user = await requireUser();
  const data = await getQuestionsPage(user.id);
  return <QuestionsView {...data} today={isoDay()} />;
}

function QuestionsSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Carregando questões">
      <Skeleton className="h-5 w-56" />
      <Skeleton className="h-11 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
