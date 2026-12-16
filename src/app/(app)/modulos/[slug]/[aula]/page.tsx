import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { getLesson, getLessonNav } from "@/lib/data";
import { InlineMarkdown, Markdown } from "@/components/markdown";
import { Skeleton } from "@/components/ui/skeleton";
import { SummaryView } from "../../_components/summary-view";
import { MarkViewed } from "./_components/mark-viewed";
import { Quiz } from "./_components/quiz";
import { Understood } from "./_components/understood";

type Params = PageProps<"/modulos/[slug]/[aula]">["params"];

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, aula } = await params;
  const lesson = await db.lesson.findFirst({ where: { slug: aula, topic: { module: { slug } } }, select: { title: true } });
  return { title: lesson?.title ?? "Aula" };
}

export default function LessonPage({ params }: PageProps<"/modulos/[slug]/[aula]">) {
  return (
    <Suspense fallback={<LessonSkeleton />}>
      <LessonView params={params} />
    </Suspense>
  );
}

async function LessonView({ params }: { params: Params }) {
  const [{ slug, aula }, user] = await Promise.all([params, requireUser()]);
  const [lesson, nav] = await Promise.all([getLesson(slug, aula, user.id), getLessonNav(slug, user.id)]);
  if (!lesson || !nav) notFound();

  const index = nav.lessons.findIndex((l) => l.slug === aula);
  const previous = nav.lessons[index - 1];
  const next = nav.lessons[index + 1];
  const real = lesson.quiz.filter((q) => q.source).length;

  return (
    <article className="grid grid-cols-1 gap-6">
      <MarkViewed topicId={lesson.topicId} />
      <header className="grid gap-3">
        <p className="text-sm text-muted-foreground">
          {nav.lessons[index].section} · Aula {index + 1} de {nav.lessons.length}
        </p>
        <h1 className="text-3xl font-bold leading-[1.15] tracking-tight [overflow-wrap:anywhere] md:text-4xl">{lesson.title}</h1>
        <p className="text-muted-foreground [overflow-wrap:anywhere]">
          No edital: <InlineMarkdown>{lesson.syllabus}</InlineMarkdown>
        </p>
      </header>

      <SummaryView md={lesson.bodyMd} />

      <Understood topicId={lesson.topicId} understood={lesson.understood} questions={lesson.quiz.length} />

      <section id="questoes" aria-labelledby="quiz-title" className="scroll-mt-20">
        {lesson.understood ? (
          <>
            <h2 id="quiz-title" className="text-3xl font-bold">Perguntas e respostas</h2>
            <p className="mb-5 mt-1 text-muted-foreground">
              {real > 0
                ? `${real} ${real === 1 ? "caiu em prova" : "caíram em provas anteriores"} e ${lesson.quiz.length - real} ${lesson.quiz.length - real === 1 ? "é inédita" : "são inéditas"}, no estilo da FCC.`
                : "Questões inéditas, escritas no estilo da FCC. Não encontramos questão de prova com fonte confiável para este conteúdo."}
            </p>
            <Quiz
              key={lesson.topicId}
              topicId={lesson.topicId}
              firstResult={lesson.firstResult}
              questions={lesson.quiz.map((q) => ({
                source: q.source,
                answer: q.answer,
                officialKey: q.officialKey,
                statement: <Markdown>{q.statementMd}</Markdown>,
                options: q.options.map((o, i) => <Markdown key={i} className="prose-option">{o}</Markdown>),
                comment: <Markdown className="prose-callout">{q.commentMd}</Markdown>,
              }))}
            />
          </>
        ) : (
          <div className="flex items-center gap-4 rounded-2xl border-2 border-dashed border-mid p-5 text-muted-foreground md:p-6">
            <Lock className="size-8 shrink-0" aria-hidden />
            <div>
              <h2 id="quiz-title" className="text-2xl font-bold text-ink">Perguntas e respostas</h2>
              <p>Marque que entendeu o conteúdo para liberar as {lesson.quiz.length} questões.</p>
            </div>
          </div>
        )}
      </section>

      <nav aria-label="Outras aulas" className="grid gap-4 sm:grid-cols-2">
        {previous ? (
          <Link href={`/modulos/${slug}/${previous.slug}`} className="flex items-center gap-3 rounded-2xl border-2 border-hairline p-4 hover:bg-surface">
            <ArrowLeft className="size-6 shrink-0" aria-hidden />
            <span><span className="block text-sm text-muted-foreground">Anterior</span><span className="font-bold">{previous.menuLabel}</span></span>
          </Link>
        ) : <span className="hidden sm:block" />}
        {next && (
          <Link href={`/modulos/${slug}/${next.slug}`} className="flex items-center justify-end gap-3 rounded-2xl border-2 border-hairline p-4 text-right hover:bg-surface">
            <span><span className="block text-sm text-muted-foreground">Próxima</span><span className="font-bold">{next.menuLabel}</span></span>
            <ArrowRight className="size-6 shrink-0" aria-hidden />
          </Link>
        )}
      </nav>
    </article>
  );
}

function LessonSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Carregando aula">
      <Skeleton className="h-5 w-64" />
      <Skeleton className="h-12 w-full max-w-lg" />
      <Skeleton className="h-56 w-full rounded-2xl" />
      <Skeleton className="h-96 w-full rounded-2xl" />
    </div>
  );
}
