import { describe, expect, it } from "vitest";
import { daysUntil, isoDay } from "./rules";

describe("datas", () => {
  it("isoDay usa o fuso de São Paulo", () => {
    // 02:00 UTC do dia 15 ainda é dia 14 em Vitória
    expect(isoDay(new Date("2026-12-15T02:00:00Z"))).toBe("2026-12-14");
  });
  it("conta os dias até a prova", () => expect(daysUntil("2027-02-21", "2026-12-14")).toBe(69));
});
