import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import {
  dateToDay,
  dayToDate,
  goalCurrent,
  isoDay,
  levelInfo,
  mockScore,
  totalXp,
  weightedProgress,
  type GoalKind,
} from "@/lib/rules";

export async function getModulesWithProgress(userId: string) {
  const [modules, totals, done] = await Promise.all([
    db.module.findMany({ orderBy: { order: "asc" } }),
    db.topic.groupBy({ by: ["moduleId"], where: { archived: false }, _count: { _all: true } }),
    db.topic.groupBy({
      by: ["moduleId"],
      where: { archived: false, progress: { some: { userId } } },
      _count: { _all: true },
    }),
  ]);
  const t = new Map(totals.map((r) => [r.moduleId, r._count._all]));
  const d = new Map(done.map((r) => [r.moduleId, r._count._all]));
  return modules.map((m) => ({
    ...m,
    total: t.get(m.id) ?? 0,
    done: d.get(m.id) ?? 0,
  }));
}

export type ModuleWithProgress = Awaited<ReturnType<typeof getModulesWithProgress>>[number];

export async function getStats(userId: string) {
  const [modules, q, errors, reviews, mocks, blocks, goalsDone] = await Promise.all([
    getModulesWithProgress(userId),
    db.questionLog.aggregate({ where: { userId }, _sum: { total: true, correct: true } }),
    db.errorEntry.count({ where: { userId } }),
    db.errorEntry.aggregate({ where: { userId }, _sum: { reviewCount: true } }),
    db.mockExam.findMany({ where: { userId }, select: { generalCorrect: true, specificCorrect: true } }),
    db.userPlanBlock.count({ where: { userId, doneAt: { not: null } } }),
    db.goal.count({ where: { userId, completedAt: { not: null } } }),
  ]);
  const topicsWeighted = modules.reduce((s, m) => s + m.done * m.weight, 0);
  const questions = q._sum.total ?? 0;
  const correct = q._sum.correct ?? 0;
  const xp = totalXp({
    topicsWeighted,
    questions,
    correct,
    errorEntries: errors,
    errorReviews: reviews._sum.reviewCount ?? 0,
    mockExams: mocks.length,
    planBlocksDone: blocks,
    goalsDone,
  });
  const bestMock = mocks.reduce((b, m) => Math.max(b, mockScore(m.generalCorrect, m.specificCorrect)), 0);
  return {
    modules,
    progress: weightedProgress(modules),
    topicsDone: modules.reduce((s, m) => s + m.done, 0),
    topicsTotal: modules.reduce((s, m) => s + m.total, 0),
    questions,
    correct,
    reviews: reviews._sum.reviewCount ?? 0,
    bestMockX100: Math.round(bestMock * 100),
    level: levelInfo(xp),
  };
}

export type Stats = Awaited<ReturnType<typeof getStats>>;

/** Blocos do plano que caem num dia para o usuário (considerando os que ele moveu). */
export async function getPlanForDays(userId: string, from: string, to: string) {
  const start = dayToDate(from);
  const end = dayToDate(to);
  const blocks = await db.planBlock.findMany({
    where: {
      OR: [
        { date: { gte: start, lte: end }, users: { none: { userId, movedToDate: { not: null } } } },
        { users: { some: { userId, movedToDate: { gte: start, lte: end } } } },
      ],
    },
    include: { users: { where: { userId } }, module: { select: { code: true, slug: true, name: true } } },
    orderBy: [{ date: "asc" }, { order: "asc" }],
  });
  return blocks.map((b) => {
    const u = b.users[0];
    return {
      id: b.id,
      title: b.title,
      detail: b.detail,
      kind: b.kind,
      module: b.module,
      originalDay: dateToDay(b.date),
      day: u?.movedToDate ? dateToDay(u.movedToDate) : dateToDay(b.date),
      moved: !!u?.movedToDate,
      done: !!u?.doneAt,
    };
  });
}

export type PlanEntry = Awaited<ReturnType<typeof getPlanForDays>>[number];

export async function getTasksForDays(userId: string, from: string, to: string) {
  return db.task.findMany({
    where: { userId, dueDate: { gte: dayToDate(from), lte: dayToDate(to) } },
    orderBy: [{ doneAt: { sort: "asc", nulls: "first" } }, { createdAt: "asc" }],
  });
}

export async function getGoalsWithProgress(userId: string) {
  const goals = await db.goal.findMany({
    where: { userId },
    include: { module: { select: { code: true, name: true } } },
    orderBy: [{ completedAt: { sort: "asc", nulls: "first" } }, { deadline: "asc" }],
  });
  if (!goals.length) return [];
  const stats = await getStats(userId);
  return goals.map((g) => {
    const topics = g.moduleId ? stats.modules.find((m) => m.id === g.moduleId)?.done ?? 0 : stats.topicsDone;
    const current = goalCurrent(g.kind as GoalKind, {
      questions: stats.questions,
      topics,
      bestMockScoreX100: stats.bestMockX100,
      reviews: stats.reviews,
    }, g.manualValue);
    return { ...g, current, pct: Math.min(1, g.target ? current / g.target : 0) };
  });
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

/** Questões feitas e acertos por módulo, para o usuário. */
export async function getQuestionStatsByModule(userId: string) {
  const rows = await db.questionLog.groupBy({
    by: ["moduleId"],
    where: { userId },
    _sum: { total: true, correct: true },
  });
  return new Map(rows.map((r) => [r.moduleId, { total: r._sum.total ?? 0, correct: r._sum.correct ?? 0 }]));
}

/** Tudo da página de um módulo: conteúdo, tópicos marcados, questões e anotações do usuário. */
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
  const [logs, notes, openErrors, agg] = await Promise.all([
    db.questionLog.findMany({
      where: { userId, moduleId: mod.id },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
      take: 50,
      include: { topic: { select: { text: true } }, _count: { select: { errors: true } } },
    }),
    db.note.findMany({
      where: { userId, moduleId: mod.id },
      orderBy: { updatedAt: "desc" },
      include: { topic: { select: { text: true } } },
    }),
    db.errorEntry.count({ where: { userId, moduleId: mod.id, reviewCount: 0 } }),
    db.questionLog.aggregate({ where: { userId, moduleId: mod.id }, _sum: { total: true, correct: true } }),
  ]);
  const topics = mod.topics.map(({ progress, ...t }) => ({ ...t, checked: progress.length > 0 }));
  const totals = { total: agg._sum.total ?? 0, correct: agg._sum.correct ?? 0 };
  return { ...mod, topics, logs, notes, openErrors, totals };
}

export type ModuleDetail = NonNullable<Awaited<ReturnType<typeof getModuleDetail>>>;

/** Lista de módulos para navegação (conteúdo, igual para todos): em cache, muda só na importação. */
export async function getModuleNav() {
  "use cache";
  cacheLife("hours");
  cacheTag("content");
  return db.module.findMany({ orderBy: { order: "asc" }, select: { slug: true, code: true, block: true } });
}

/** Página de questões: histórico de registros e caderno de erros (nunca revisados primeiro). */
export async function getQuestionsPage(userId: string) {
  const modSelect = { select: { id: true, code: true, name: true } } as const;
  const [logs, errors, modules] = await Promise.all([
    db.questionLog.findMany({
      where: { userId },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
      include: { module: modSelect, topic: { select: { text: true } }, _count: { select: { errors: true } } },
    }),
    db.errorEntry.findMany({
      where: { userId },
      orderBy: [{ lastReviewedAt: { sort: "asc", nulls: "first" } }, { createdAt: "desc" }],
      include: { module: modSelect },
    }),
    db.module.findMany({ orderBy: { order: "asc" }, ...modSelect }),
  ]);
  return {
    modules,
    logs: logs.map((l) => ({
      id: l.id,
      module: l.module,
      topic: l.topic?.text ?? null,
      day: dateToDay(l.date),
      total: l.total,
      correct: l.correct,
      source: l.source,
      errors: l._count.errors,
    })),
    errors: errors.map((e) => ({
      id: e.id,
      module: e.module,
      subject: e.subject,
      rule: e.rule,
      reviewCount: e.reviewCount,
      lastReviewedDay: e.lastReviewedAt ? isoDay(e.lastReviewedAt) : null,
    })),
  };
}

export type QuestionsPageData = Awaited<ReturnType<typeof getQuestionsPage>>;
