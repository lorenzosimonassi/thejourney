import { dayToDate } from "@/lib/rules";

const scoreFormat = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dayFormat = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", timeZone: "UTC" });

/** Nota com duas casas, como no edital: 7,5 → "7,50". */
export const formatScore = (n: number) => scoreFormat.format(n);

export const formatDay = (day: string) => dayFormat.format(dayToDate(day));

/** 225 → "3h45". */
export function formatDuration(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, "0")}`;
}
