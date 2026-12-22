import { describe, it, expect } from "vitest";
import { simulacroPlan, areaTimedBank, timedBankForVersion, areaVersion } from "@/lib/area-simulacro.server";
import { AREA_TESTS } from "@/lib/exam-components";

describe("simulacro con tiempo por área (21 dic 2026)", () => {
  for (const p of ["ingreso-docente", "ascenso-reubicacion"] as const) {
    it(`${p}: 40 preguntas distintas, 20 generales y 20 de saberes específicos en las 15 áreas`, () => {
      expect(AREA_TESTS[p].length).toBe(15);
      for (const a of AREA_TESTS[p]) {
        const plan = simulacroPlan(p, a.id)!;
        const b = areaTimedBank(p, a.id)!;
        expect(b.questions).toHaveLength(40);
        expect(new Set(b.questions.map(q => q.id)).size).toBe(40);
        expect(plan.filter(x => x.general).reduce((t, x) => t + x.count, 0)).toBe(20);
        expect(plan.filter(x => !x.general).reduce((t, x) => t + x.count, 0)).toBe(20);
        expect(timedBankForVersion(p, areaVersion(a.id)).questions.map(q => q.id)).toEqual(b.questions.map(q => q.id));
      }
    });
  }
  it("un área desconocida vuelve al simulacro general", () => {
    expect(areaTimedBank("ingreso-docente", "nada")).toBeNull();
    expect(timedBankForVersion("ingreso-docente", "area:nada").questions).toHaveLength(40);
  });
});
