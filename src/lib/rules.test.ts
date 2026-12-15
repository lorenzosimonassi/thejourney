import { describe, expect, it } from "vitest";
import {
  addDays,
  daysUntil,
  goalCurrent,
  isoDay,
  levelInfo,
  mockName,
  mockScore,
  mockTargetOf,
  resolveWeek,
  totalXp,
  weekStart,
  weightedProgress,
  xpToReach,
} from "./rules";

describe("mockScore (item 11.2 do edital)", () => {
  it("gabarito completo = 10", () => expect(mockScore(30, 50)).toBe(10));
  it("zero = 0", () => expect(mockScore(0, 0)).toBe(0));
  it("Específicos pesam o dobro", () => {
    // Gerais 15/30 = 5; Específicos 40/50 = 8 → (5 + 16) / 3 = 7
    expect(mockScore(15, 40)).toBe(7);
  });
  it("arredonda em 2 casas", () => expect(mockScore(20, 31)).toBe(6.36));
  it("rejeita valores fora da faixa", () => {
    expect(() => mockScore(31, 0)).toThrow();
    expect(() => mockScore(0, 51)).toThrow();
  });
});

describe("simulados do plano", () => {
  it("monta o nome e reencontra a meta", () => {
    expect(mockName("Simulado 2", " TRT 2022 ")).toBe("Simulado 2 · TRT 2022");
    expect(mockTargetOf(mockName("Simulado 2", "TRT 2022"))?.target).toBe(6.5);
    expect(mockTargetOf(mockName("Diagnóstico", ""))?.name).toBe("Diagnóstico");
  });
  it("outros simulados não têm meta", () => {
    expect(mockName("", "TRT 2022")).toBe("TRT 2022");
    expect(mockTargetOf("TRT 2022")).toBeNull();
    expect(mockTargetOf("Simulado 20")).toBeNull();
  });
});

describe("weightedProgress", () => {
  it("pondera pelo peso do bloco", () => {
    // Específicos: 5/10 (peso 2) → 10/20; Gerais: 10/10 (peso 1) → 10/10; total 20/30
    expect(weightedProgress([{ weight: 2, total: 10, done: 5 }, { weight: 1, total: 10, done: 10 }])).toBeCloseTo(2 / 3);
  });
  it("sem tópicos = 0", () => expect(weightedProgress([])).toBe(0));
});

describe("XP e nível", () => {
  const zero = { topicsWeighted: 0, questions: 0, correct: 0, errorEntries: 0, errorReviews: 0, mockExams: 0, planBlocksDone: 0, goalsDone: 0 };
  it("soma cada ação", () => {
    expect(totalXp({ ...zero, topicsWeighted: 3 })).toBe(30); // 1 tópico de Específicos (2) + 1 de Gerais (1)
    expect(totalXp({ ...zero, questions: 20, correct: 15 })).toBe(35);
    expect(totalXp({ ...zero, mockExams: 1, planBlocksDone: 2, goalsDone: 1, errorEntries: 1, errorReviews: 2 })).toBe(50 + 10 + 25 + 3 + 4);
  });
  it("curva de nível: de n para n+1 custa 100·n", () => {
    expect(xpToReach(1)).toBe(0);
    expect(xpToReach(2)).toBe(100);
    expect(xpToReach(3)).toBe(300);
    expect(levelInfo(0)).toMatchObject({ level: 1, inLevel: 0, needed: 100 });
    expect(levelInfo(99).level).toBe(1);
    expect(levelInfo(100)).toMatchObject({ level: 2, inLevel: 0, needed: 200, toNext: 200 });
    expect(levelInfo(350)).toMatchObject({ level: 3, inLevel: 50, needed: 300 });
  });
});

describe("metas", () => {
  const s = { questions: 120, topics: 30, bestMockScoreX100: 712, reviews: 9 };
  it("lê o valor certo por tipo", () => {
    expect(goalCurrent("QUESTIONS", s, 0)).toBe(120);
    expect(goalCurrent("TOPICS", s, 0)).toBe(30);
    expect(goalCurrent("MOCK_SCORE", s, 0)).toBe(712);
    expect(goalCurrent("REVIEWS", s, 0)).toBe(9);
    expect(goalCurrent("MANUAL", s, 4)).toBe(4);
  });
});

describe("datas", () => {
  it("isoDay usa o fuso de São Paulo", () => {
    // 02:00 UTC do dia 15 ainda é dia 14 em Vitória
    expect(isoDay(new Date("2026-12-15T02:00:00Z"))).toBe("2026-12-14");
  });
  it("aritmética de dias", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(daysUntil("2027-02-21", "2026-12-14")).toBe(69);
  });
  it("weekStart retorna a segunda", () => {
    expect(weekStart("2026-12-14")).toBe("2026-12-14");
    expect(weekStart("2026-12-20")).toBe("2026-12-14");
    expect(weekStart("2026-12-17")).toBe("2026-12-14");
  });
});

describe("resolveWeek", () => {
  const at = (p: unknown) => resolveWeek(p, "2026-12-16", "2026-12-14", "2027-02-21");
  it("usa a segunda-feira do dia pedido", () => expect(at("2027-01-17")).toBe("2027-01-11"));
  it("sem valor ou com valor inválido, usa a semana de hoje", () => {
    expect(at(undefined)).toBe("2026-12-14");
    expect(at("2027-13-45")).toBe("2026-12-14");
    expect(at(["2027-01-17"])).toBe("2026-12-14");
  });
  it("não sai do período do plano", () => {
    expect(at("2020-01-01")).toBe("2026-12-14");
    expect(at("2030-01-01")).toBe("2027-02-15");
  });
});
