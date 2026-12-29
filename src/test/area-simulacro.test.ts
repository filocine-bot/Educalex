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
  it("primero van las 20 del área; las entregas anteriores conservan su orden", () => {
    const now = areaTimedBank("ingreso-docente", "matematicas")!.questions, old = timedBankForVersion("ingreso-docente", "area:matematicas").questions;
    const general = (c: string) => /^(Lectura crítica|Razonamiento cuantitativo|Competencias blandas|Prueba psicotécnica)/.test(c);
    expect(now.slice(0, 20).some(q => general(q.competency))).toBe(false);
    expect(now.slice(20).every(q => general(q.competency))).toBe(true);
    expect(general(old[0]!.competency)).toBe(true);
    expect(old.map(q => q.id).sort()).toEqual(now.map(q => q.id).sort());
  });
  it("un área desconocida vuelve al simulacro general", () => {
    expect(areaTimedBank("ingreso-docente", "nada")).toBeNull();
    expect(timedBankForVersion("ingreso-docente", "area:nada").questions).toHaveLength(40);
  });
});

describe("simulacro de Director rural (rector)", () => {
  it("40 preguntas: 20 generales (4 LC, 4 RC, 6 blandas, 6 psicotécnica) y 20 del cargo", () => {
    const plan = simulacroPlan("rector", "director-rural")!;
    const sum = (f: (x: { title: string; count: number; general: boolean }) => boolean) => plan.filter(f).reduce((n, x) => n + x.count, 0);
    expect(sum(() => true)).toBe(40);
    expect(sum(x => x.general)).toBe(20);
    expect(sum(x => x.title.startsWith("Gestión"))).toBe(20);
    expect(areaTimedBank("rector", "director-rural")!.questions).toHaveLength(40);
  });
});
