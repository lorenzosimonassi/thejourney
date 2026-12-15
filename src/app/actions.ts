"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { dayToDate, goalCurrent, isoDay, type GoalKind } from "@/lib/rules";
import { getStats, LESSON_SOURCE } from "@/lib/data";
import { LETTERS, quizSchema } from "@/lib/content/lesson";

export type ActionResult = { ok: true } | { ok: false; error: string };

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data inválida");

function fail(e: unknown): ActionResult {
  unstable_rethrow(e);
  if (e instanceof z.ZodError) return { ok: false, error: e.issues[0]?.message ?? "Dados inválidos" };
  console.error(e);
  return { ok: false, error: "Não foi possível salvar. Tente de novo." };
}

function refresh() {
  revalidatePath("/", "layout");
}

/** Marca metas automáticas que atingiram o alvo (e desmarca as que deixaram de atingir). */
async function syncGoals(userId: string) {
  const goals = await db.goal.findMany({ where: { userId, kind: { not: "MANUAL" } } });
  if (!goals.length) return;
  const stats = await getStats(userId);
  for (const g of goals) {
    const topics = g.moduleId ? stats.modules.find((m) => m.id === g.moduleId)?.done ?? 0 : stats.topicsDone;
    const current = goalCurrent(g.kind as GoalKind, {
      questions: stats.questions,
      topics,
      bestMockScoreX100: stats.bestMockX100,
      reviews: stats.reviews,
    }, g.manualValue);
    const reached = current >= g.target;
    if (reached && !g.completedAt) await db.goal.update({ where: { id: g.id }, data: { completedAt: new Date() } });
    if (!reached && g.completedAt) await db.goal.update({ where: { id: g.id }, data: { completedAt: null } });
  }
}

// ───────────── Tópicos ─────────────

export async function toggleTopic(topicId: string, checked: boolean): Promise<ActionResult> {
  try {
    const user = await requireUser();
    z.string().min(1).parse(topicId);
    if (checked) {
      await db.topicProgress.upsert({
        where: { userId_topicId: { userId: user.id, topicId } },
        create: { userId: user.id, topicId },
        update: {},
      });
    } else {
      await db.topicProgress.deleteMany({ where: { userId: user.id, topicId } });
    }
    await syncGoals(user.id);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/**
 * Corrige as questões do fim da aula. Só a primeira vez entra nas estatísticas:
 * refazer é treino e não infla o acerto nem o XP.
 */
export async function submitQuiz(topicId: string, answers: string[]): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const v = z.object({ topicId: z.string().min(1), answers: z.array(z.enum(LETTERS)) }).parse({ topicId, answers });
    const topic = await db.topic.findUnique({
      where: { id: v.topicId },
      select: { moduleId: true, lesson: { select: { quiz: true } }, progress: { where: { userId: user.id } } },
    });
    if (!topic?.lesson) return { ok: false, error: "Aula não encontrada" };
    if (!topic.progress.length) return { ok: false, error: "Marque que entendeu o conteúdo antes de responder" };
    const quiz = quizSchema.parse(topic.lesson.quiz);
    if (v.answers.length !== quiz.length) return { ok: false, error: "Responda todas as questões" };
    const where = { userId: user.id, topicId: v.topicId, source: LESSON_SOURCE };
    if (await db.questionLog.findFirst({ where, select: { id: true } })) return { ok: true };
    await db.questionLog.create({
      data: {
        ...where,
        moduleId: topic.moduleId,
        date: dayToDate(isoDay()),
        total: quiz.length,
        correct: quiz.filter((q, i) => q.answer === v.answers[i]).length,
      },
    });
    await syncGoals(user.id);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Questões e erros ─────────────

const errorInput = z.object({
  subject: z.string().trim().min(1, "Diga o assunto do erro").max(120),
  rule: z.string().trim().min(1, "Escreva a regra para não errar de novo").max(400),
});

const questionInput = z
  .object({
    moduleId: z.string().min(1, "Escolha o módulo"),
    topicId: z.string().optional().nullable(),
    date: day,
    total: z.coerce.number().int().min(1, "Pelo menos 1 questão").max(500),
    correct: z.coerce.number().int().min(0).max(500),
    source: z.string().trim().max(120).optional().nullable(),
    errors: z.array(errorInput).max(50).default([]),
  })
  .refine((v) => v.correct <= v.total, { message: "Acertos não podem passar do total", path: ["correct"] });

export async function logQuestions(input: z.input<typeof questionInput>): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const v = questionInput.parse(input);
    await db.questionLog.create({
      data: {
        userId: user.id,
        moduleId: v.moduleId,
        topicId: v.topicId || null,
        date: dayToDate(v.date),
        total: v.total,
        correct: v.correct,
        source: v.source || null,
        errors: {
          create: v.errors.map((e) => ({ userId: user.id, moduleId: v.moduleId, subject: e.subject, rule: e.rule })),
        },
      },
    });
    await syncGoals(user.id);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteQuestionLog(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    await db.$transaction([
      db.errorEntry.deleteMany({ where: { userId: user.id, questionLogId: id } }),
      db.questionLog.deleteMany({ where: { id, userId: user.id } }),
    ]);
    await syncGoals(user.id);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function addError(input: { moduleId: string } & z.input<typeof errorInput>): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const v = errorInput.extend({ moduleId: z.string().min(1, "Escolha o módulo") }).parse(input);
    await db.errorEntry.create({ data: { userId: user.id, ...v } });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Revisar um erro conta no máximo uma vez por dia. */
export async function reviewError(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const entry = await db.errorEntry.findFirst({ where: { id, userId: user.id } });
    if (!entry) return { ok: false, error: "Erro não encontrado" };
    if (entry.lastReviewedAt && isoDay(entry.lastReviewedAt) === isoDay()) {
      return { ok: false, error: "Você já revisou esse erro hoje" };
    }
    await db.errorEntry.update({
      where: { id },
      data: { reviewCount: { increment: 1 }, lastReviewedAt: new Date() },
    });
    await syncGoals(user.id);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteError(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    await db.errorEntry.deleteMany({ where: { id, userId: user.id } });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Simulados ─────────────

const mockInput = z.object({
  date: day,
  name: z.string().trim().min(1, "Dê um nome ao simulado").max(120),
  generalCorrect: z.coerce.number().int().min(0).max(30, "Gerais vai até 30"),
  specificCorrect: z.coerce.number().int().min(0).max(50, "Específicos vai até 50"),
  durationMin: z.coerce.number().int().min(0).max(600).optional().nullable(),
  weakPoint: z.string().trim().max(200).optional().nullable(),
});

export async function logMockExam(input: z.input<typeof mockInput>): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const v = mockInput.parse(input);
    await db.mockExam.create({
      data: { ...v, userId: user.id, date: dayToDate(v.date), durationMin: v.durationMin || null, weakPoint: v.weakPoint || null },
    });
    await syncGoals(user.id);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteMockExam(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    await db.mockExam.deleteMany({ where: { id, userId: user.id } });
    await syncGoals(user.id);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Planner ─────────────

export async function setPlanBlockDone(planBlockId: string, done: boolean): Promise<ActionResult> {
  try {
    const user = await requireUser();
    await db.userPlanBlock.upsert({
      where: { userId_planBlockId: { userId: user.id, planBlockId } },
      create: { userId: user.id, planBlockId, doneAt: done ? new Date() : null },
      update: { doneAt: done ? new Date() : null },
    });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Move um bloco do plano para outro dia (null volta para o dia original). */
export async function movePlanBlock(planBlockId: string, toDay: string | null): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const block = await db.planBlock.findUnique({ where: { id: planBlockId } });
    if (!block) return { ok: false, error: "Bloco não encontrado" };
    const target = toDay ? dayToDate(day.parse(toDay)) : null;
    const moved = target && target.getTime() !== block.date.getTime() ? target : null;
    await db.userPlanBlock.upsert({
      where: { userId_planBlockId: { userId: user.id, planBlockId } },
      create: { userId: user.id, planBlockId, movedToDate: moved },
      update: { movedToDate: moved },
    });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Mundinho: tarefas ─────────────

const taskInput = z.object({
  text: z.string().trim().min(1, "Escreva a tarefa").max(200),
  dueDate: day.optional().nullable(),
});

export async function createTask(input: z.input<typeof taskInput>): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const v = taskInput.parse(input);
    await db.task.create({ data: { userId: user.id, text: v.text, dueDate: v.dueDate ? dayToDate(v.dueDate) : null } });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function toggleTask(id: string, done: boolean): Promise<ActionResult> {
  try {
    const user = await requireUser();
    await db.task.updateMany({ where: { id, userId: user.id }, data: { doneAt: done ? new Date() : null } });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteTask(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    await db.task.deleteMany({ where: { id, userId: user.id } });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Mundinho: anotações ─────────────

const noteInput = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, "Dê um título").max(160),
  bodyMd: z.string().max(50_000).default(""),
  moduleId: z.string().optional().nullable(),
  topicId: z.string().optional().nullable(),
});

export async function saveNote(input: z.input<typeof noteInput>): Promise<ActionResult & { id?: string }> {
  try {
    const user = await requireUser();
    const v = noteInput.parse(input);
    const data = { title: v.title, bodyMd: v.bodyMd, moduleId: v.moduleId || null, topicId: v.topicId || null };
    if (v.id) {
      const r = await db.note.updateMany({ where: { id: v.id, userId: user.id }, data });
      if (!r.count) return { ok: false, error: "Anotação não encontrada" };
      refresh();
      return { ok: true, id: v.id };
    }
    const n = await db.note.create({ data: { ...data, userId: user.id } });
    refresh();
    return { ok: true, id: n.id };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteNote(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    await db.note.deleteMany({ where: { id, userId: user.id } });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Mundinho: metas ─────────────

const goalInput = z.object({
  title: z.string().trim().min(1, "Dê um nome à meta").max(160),
  kind: z.enum(["QUESTIONS", "TOPICS", "MOCK_SCORE", "REVIEWS", "MANUAL"]),
  target: z.coerce.number().positive("O alvo precisa ser maior que zero").max(100_000),
  deadline: day.optional().nullable(),
  moduleId: z.string().optional().nullable(),
});

export async function createGoal(input: z.input<typeof goalInput>): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const v = goalInput.parse(input);
    // Nota é guardada ×100 (7,5 → 750).
    const target = v.kind === "MOCK_SCORE" ? Math.round(Math.min(v.target, 10) * 100) : Math.round(v.target);
    await db.goal.create({
      data: {
        userId: user.id,
        title: v.title,
        kind: v.kind,
        target,
        deadline: v.deadline ? dayToDate(v.deadline) : null,
        moduleId: v.kind === "TOPICS" ? v.moduleId || null : null,
      },
    });
    await syncGoals(user.id);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function setGoalManualValue(id: string, value: number): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const v = z.number().int().min(0).max(100_000).parse(value);
    const g = await db.goal.findFirst({ where: { id, userId: user.id, kind: "MANUAL" } });
    if (!g) return { ok: false, error: "Meta não encontrada" };
    const reached = v >= g.target;
    await db.goal.update({
      where: { id },
      data: { manualValue: v, completedAt: reached ? g.completedAt ?? new Date() : null },
    });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteGoal(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    await db.goal.deleteMany({ where: { id, userId: user.id } });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
