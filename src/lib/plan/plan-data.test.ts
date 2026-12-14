import { describe, expect, it } from "vitest";
import { buildPlan, PLAN_END, PLAN_START } from "./plan-data";
import { addDays } from "@/lib/rules";

const plan = buildPlan();
const on = (d: string) => plan.filter((b) => b.date === d);

describe("buildPlan", () => {
  it("cobre todos os 70 dias, de 14/12 a 21/02", () => {
    const days = new Set(plan.map((b) => b.date));
    expect(days.size).toBe(70);
    for (let d = PLAN_START; d <= PLAN_END; d = addDays(d, 1)) expect(days.has(d)).toBe(true);
  });

  it("ids são únicos e estáveis", () => {
    expect(new Set(plan.map((b) => b.id)).size).toBe(plan.length);
    expect(buildPlan().map((b) => b.id)).toEqual(plan.map((b) => b.id));
  });

  it("segunda da S1: marco da inscrição + 2 Principais + Português + revisão", () => {
    expect(on("2026-12-14").map((b) => b.kind)).toEqual(["MARCO", "PRINCIPAL", "PRINCIPAL", "GERAIS", "REVISAO"]);
    expect(on("2026-12-14")[1].moduleCode).toBe("E03");
    expect(on("2026-12-14")[2].moduleCode).toBe("E01");
  });

  it("folgas substituem os blocos", () => {
    expect(on("2026-12-25").map((b) => b.kind)).toEqual(["FOLGA"]);
    expect(on("2027-02-09").map((b) => b.kind)).toEqual(["FOLGA"]);
  });

  it("simulados nas datas do cronograma", () => {
    const sims = plan.filter((b) => b.kind === "SIMULADO").map((b) => b.date);
    expect(sims).toEqual(["2026-12-20", "2027-01-17", "2027-01-31", "2027-02-07", "2027-02-13", "2027-02-17"]);
  });

  it("termina com a prova", () => {
    expect(on("2027-02-21")[0].title).toMatch(/PROVA/);
  });

  it("todo módulo citado existe", () => {
    const codes = new Set(["E01","E02","E03","E04","E05","E06","E07","E08","E09","E10","G1","G2","G3","G4"]);
    for (const b of plan) if (b.moduleCode) expect(codes.has(b.moduleCode)).toBe(true);
  });
});
