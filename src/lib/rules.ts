export const EXAM_DATE = "2027-02-21";
const TIMEZONE = "America/Sao_Paulo";

// ───────────── Datas (fuso de Vitória/ES = São Paulo) ─────────────

/** "YYYY-MM-DD" da data no fuso do concurso. */
export function isoDay(d: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE }).format(d);
}

/** Data UTC à meia-noite para colunas @db.Date. */
export function dayToDate(day: string): Date {
  return new Date(`${day}T00:00:00.000Z`);
}

export function daysUntil(target: string, from: string): number {
  return Math.round((dayToDate(target).getTime() - dayToDate(from).getTime()) / 86_400_000);
}
