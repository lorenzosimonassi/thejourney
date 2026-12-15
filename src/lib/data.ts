import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import { quizSchema } from "@/lib/content/lesson";

/** Parte dos tópicos que a pessoa já marcou em cada módulo (0 a 1), por slug. */
export async function getModuleProgress(userId: string) {
  const modules = await db.module.findMany({
    select: {
      slug: true,
      _count: { select: { topics: { where: { archived: false } } } },
      topics: { where: { archived: false, progress: { some: { userId } } }, select: { id: true } },
    },
  });
  return new Map(modules.map((m) => [m.slug, m._count.topics ? m.topics.length / m._count.topics : 0]));
}

export async function getModuleOptions() {
  return db.module.findMany({
    orderBy: { order: "asc" },
    select: {
      id: true,
      code: true,
      name: true,
      topics: { where: { archived: false }, orderBy: { order: "asc" }, select: { id: true, text: true } },
    },
  });
}

/** Tudo da página de um módulo: conteúdo, tópicos marcados e questões do usuário. */
export async function getModuleDetail(slug: string, userId: string) {
  const mod = await db.module.findUnique({
    where: { slug },
    include: {
      sections: { orderBy: { order: "asc" } },
      topics: {
        where: { archived: false },
        orderBy: { order: "asc" },
        include: { progress: { where: { userId }, select: { checkedAt: true } } },
      },
    },
  });
  if (!mod) return null;
  const [logs, agg] = await Promise.all([
    db.questionLog.findMany({
      where: { userId, moduleId: mod.id },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
      take: 50,
      include: { topic: { select: { text: true } } },
    }),
    db.questionLog.aggregate({ where: { userId, moduleId: mod.id }, _sum: { total: true, correct: true } }),
  ]);
  const topics = mod.topics.map(({ progress, ...t }) => ({ ...t, checked: progress.length > 0 }));
  const totals = { total: agg._sum.total ?? 0, correct: agg._sum.correct ?? 0 };
  return { ...mod, topics, logs, totals };
}

export type ModuleDetail = NonNullable<Awaited<ReturnType<typeof getModuleDetail>>>;

/** Tópicos do módulo que têm aula, por seção, com o que a pessoa já marcou como entendido. */
export async function getLessonNav(slug: string, userId: string) {
  const mod = await db.module.findUnique({
    where: { slug },
    select: {
      code: true,
      name: true,
      topics: {
        where: { archived: false, lesson: { isNot: null } },
        orderBy: { order: "asc" },
        select: {
          id: true,
          section: { select: { title: true } },
          lesson: { select: { slug: true, menuLabel: true } },
          progress: { where: { userId }, select: { checkedAt: true } },
        },
      },
    },
  });
  if (!mod) return null;
  const lessons = mod.topics.flatMap((t) =>
    t.lesson ? [{ topicId: t.id, section: t.section?.title ?? "Conteúdos", ...t.lesson, done: t.progress.length > 0 }] : [],
  );
  return { code: mod.code, name: mod.name, lessons };
}

export type LessonNavItem = NonNullable<Awaited<ReturnType<typeof getLessonNav>>>["lessons"][number];

/** Origem usada no registro automático das questões respondidas no fim da aula. */
export const LESSON_SOURCE = "Questões da aula";

export async function getLesson(moduleSlug: string, lessonSlug: string, userId: string) {
  const topic = await db.topic.findFirst({
    where: { archived: false, module: { slug: moduleSlug }, lesson: { slug: lessonSlug } },
    select: {
      id: true,
      text: true,
      lesson: true,
      progress: { where: { userId }, select: { checkedAt: true } },
      questionLogs: { where: { userId, source: LESSON_SOURCE }, select: { total: true, correct: true }, take: 1 },
    },
  });
  if (!topic?.lesson) return null;
  return {
    topicId: topic.id,
    syllabus: topic.text,
    title: topic.lesson.title,
    bodyMd: topic.lesson.bodyMd,
    quiz: quizSchema.parse(topic.lesson.quiz),
    understood: topic.progress.length > 0,
    firstResult: topic.questionLogs[0] ?? null,
  };
}

/** Lista de módulos para navegação (conteúdo, igual para todos): em cache, muda só na importação. */
export async function getModuleNav() {
  "use cache";
  cacheLife("hours");
  cacheTag("content");
  return db.module.findMany({ orderBy: { order: "asc" }, select: { slug: true, code: true, name: true, block: true } });
}
