/** Regras puras do domínio: nota do edital, progresso ponderado, XP, nível e metas. */

export const EXAM_DATE = "2027-02-21";
export const PASS_SCORE = 6;
export const TIMEZONE = "America/Sao_Paulo";

// ───────────── Nota (Edital, item 11.2) ─────────────

export const GENERAL_TOTAL = 30;
export const SPECIFIC_TOTAL = 50;

export function mockScore(generalCorrect: number, specificCorrect: number): number {
  if (generalCorrect < 0 || generalCorrect > GENERAL_TOTAL) throw new RangeError("Gerais: 0 a 30");
  if (specificCorrect < 0 || specificCorrect > SPECIFIC_TOTAL) throw new RangeError("Específicos: 0 a 50");
  const g = (generalCorrect / GENERAL_TOTAL) * 10;
  const e = (specificCorrect / SPECIFIC_TOTAL) * 10;
  return Math.round(((g + 2 * e) / 3) * 100) / 100;
}

export const MOCK_TARGETS = [
  { name: "Diagnóstico", target: null, when: "S1" },
  { name: "Simulado 2", target: 6.5, when: "S5" },
  { name: "Simulado 3", target: 7.0, when: "S7" },
  { name: "Simulado 4", target: 7.5, when: "S8" },
  { name: "Simulado 5", target: 7.5, when: "S9" },
] as const;

const MOCK_SEPARATOR = " · ";

/** Nome salvo: simulado do plano e/ou prova-base ("Simulado 2 · TRT 2022"). */
export function mockName(planned: string, base: string): string {
  return [planned, base.trim()].filter(Boolean).join(MOCK_SEPARATOR);
}

/** Simulado do plano a que o registro corresponde, se houver. */
export function mockTargetOf(name: string) {
  return MOCK_TARGETS.find((t) => name === t.name || name.startsWith(t.name + MOCK_SEPARATOR)) ?? null;
}

// ───────────── Progresso ─────────────

export interface ProgressInput {
  weight: number; // 2 ou 1
  total: number; // tópicos ativos
  done: number; // tópicos marcados
}

export function ratio(done: number, total: number) {
  return total === 0 ? 0 : done / total;
}

/** Progresso geral: cada tópico vale o peso do seu bloco. */
export function weightedProgress(modules: ProgressInput[]): number {
  let num = 0;
  let den = 0;
  for (const m of modules) {
    num += m.done * m.weight;
    den += m.total * m.weight;
  }
  return ratio(num, den);
}

// ───────────── XP e nível ─────────────

export const XP = {
  topicPerWeight: 10,
  question: 1,
  correct: 1,
  errorEntry: 3,
  errorReview: 2,
  mockExam: 50,
  planBlock: 5,
  goal: 25,
} as const;

export interface XpStats {
  topicsWeighted: number; // soma dos pesos dos tópicos marcados
  questions: number;
  correct: number;
  errorEntries: number;
  errorReviews: number;
  mockExams: number;
  planBlocksDone: number;
  goalsDone: number;
}

export function totalXp(s: XpStats): number {
  return (
    s.topicsWeighted * XP.topicPerWeight +
    s.questions * XP.question +
    s.correct * XP.correct +
    s.errorEntries * XP.errorEntry +
    s.errorReviews * XP.errorReview +
    s.mockExams * XP.mockExam +
    s.planBlocksDone * XP.planBlock +
    s.goalsDone * XP.goal
  );
}

/** XP acumulado necessário para chegar ao nível n (nível 1 = 0; de n para n+1 custa 100·n). */
export function xpToReach(level: number): number {
  return 50 * level * (level - 1);
}

export function levelInfo(xp: number) {
  let level = 1;
  while (xp >= xpToReach(level + 1)) level++;
  const base = xpToReach(level);
  const next = xpToReach(level + 1);
  return { level, xp, inLevel: xp - base, needed: next - base, toNext: next - xp };
}

// ───────────── Metas ─────────────

export type GoalKind = "QUESTIONS" | "TOPICS" | "MOCK_SCORE" | "REVIEWS" | "MANUAL";

export interface GoalStats {
  questions: number;
  topics: number; // geral ou do módulo da meta
  bestMockScoreX100: number;
  reviews: number;
}

export function goalCurrent(kind: GoalKind, stats: GoalStats, manualValue: number): number {
  switch (kind) {
    case "QUESTIONS":
      return stats.questions;
    case "TOPICS":
      return stats.topics;
    case "MOCK_SCORE":
      return stats.bestMockScoreX100;
    case "REVIEWS":
      return stats.reviews;
    case "MANUAL":
      return manualValue;
  }
}

// ───────────── Datas (fuso de Vitória/ES = São Paulo) ─────────────

/** "YYYY-MM-DD" da data no fuso do concurso. */
export function isoDay(d: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE }).format(d);
}

/** Data UTC à meia-noite para colunas @db.Date. */
export function dayToDate(day: string): Date {
  return new Date(`${day}T00:00:00.000Z`);
}

export function dateToDay(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function addDays(day: string, n: number): string {
  const d = dayToDate(day);
  d.setUTCDate(d.getUTCDate() + n);
  return dateToDay(d);
}

export function daysUntil(target: string, from: string): number {
  return Math.round((dayToDate(target).getTime() - dayToDate(from).getTime()) / 86_400_000);
}

/** Segunda-feira da semana do dia. */
export function weekStart(day: string): string {
  const dow = dayToDate(day).getUTCDay(); // 0 = dom
  return addDays(day, dow === 0 ? -6 : 1 - dow);
}

/** Segunda-feira da semana pedida na URL, dentro dos limites; valor inválido cai na semana de hoje. */
export function resolveWeek(param: unknown, today: string, first: string, last: string): string {
  const valid = typeof param === "string" && /^\d{4}-\d{2}-\d{2}$/.test(param) && !Number.isNaN(dayToDate(param).getTime());
  const week = weekStart(valid ? param : today);
  const min = weekStart(first);
  const max = weekStart(last);
  return week < min ? min : week > max ? max : week;
}
