"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { dayToDate, isoDay } from "@/lib/rules";
import { LESSON_SOURCE } from "@/lib/data";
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
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Registra que a pessoa abriu a aula: marca como vista e guarda onde ela parou. */
export async function markViewed(topicId: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    z.string().min(1).parse(topicId);
    await db.topicView.upsert({
      where: { userId_topicId: { userId: user.id, topicId } },
      create: { userId: user.id, topicId },
      update: { viewedAt: new Date() },
    });
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/**
 * Corrige as questões do fim da aula. Só a primeira vez entra nas estatísticas:
 * refazer é treino e não infla o acerto.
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
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Questões ─────────────

const questionInput = z
  .object({
    moduleId: z.string().min(1, "Escolha o módulo"),
    topicId: z.string().optional().nullable(),
    date: day,
    total: z.coerce.number().int().min(1, "Pelo menos 1 questão").max(500),
    correct: z.coerce.number().int().min(0).max(500),
    source: z.string().trim().max(120).optional().nullable(),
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
      },
    });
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
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
