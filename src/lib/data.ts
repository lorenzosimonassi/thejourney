import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import { quizSchema } from "@/lib/content/lesson";

/** Entendido, só aberto ou ainda não visto. */
export type LessonStatus = "done" | "seen" | "new";

/** O que as listas de aulas mostram de cada tópico, com a marca da pessoa. */
function lessonTopicSelect(userId: string) {
  return {
    id: true,
    section: { select: { title: true } },
    lesson: { select: { slug: true, menuLabel: true } },
    progress: { where: { userId }, select: { checkedAt: true } },
    views: { where: { userId }, select: { viewedAt: true } },
  } as const;
}

type LessonTopic = {
  id: string;
  section: { title: string } | null;
  lesson: { slug: string; menuLabel: string } | null;
  progress: { checkedAt: Date }[];
  views: { viewedAt: Date }[];
};

function toLessons(topics: LessonTopic[]) {
  return topics.flatMap((t) => {
    if (!t.lesson) return [];
    const status: LessonStatus = t.progress.length ? "done" : t.views.length ? "seen" : "new";
    return [{ topicId: t.id, section: t.section?.title ?? "Conteúdos", ...t.lesson, status, done: status === "done" }];
  });
}

/** Andamento da pessoa na trilha: por módulo (slug), a parte concluída (0 a 1) e as aulas; e a última aula aberta. */
export async function getTrailProgress(userId: string) {
  const modules = await db.module.findMany({
    select: { slug: true, topics: { where: { archived: false }, orderBy: { order: "asc" }, select: lessonTopicSelect(userId) } },
  });
  const opened = modules
    .flatMap((m) => m.topics.flatMap((t) => t.views.map((v) => ({ topicId: t.id, module: m.slug, at: v.viewedAt.getTime() }))))
    .sort((a, b) => b.at - a.at);
  return {
    last: opened[0] ?? null,
    modules: new Map(
      modules.map(({ slug, topics }) => [
        slug,
        {
          value: topics.length ? topics.filter((t) => t.progress.length > 0).length / topics.length : 0,
          lessons: toLessons(topics),
        },
      ]),
    ),
  };
}

export type TrailProgress = Awaited<ReturnType<typeof getTrailProgress>>;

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
        select: lessonTopicSelect(userId),
      },
    },
  });
  if (!mod) return null;
  return { code: mod.code, name: mod.name, lessons: toLessons(mod.topics) };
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
