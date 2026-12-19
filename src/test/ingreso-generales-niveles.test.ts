// Ingreso · lectura crítica y razonamiento cuantitativo sin preguntas básicas (Enadis, 18 dic 2026).
import { describe, expect, it } from "vitest";
import { examComponents } from "@/lib/exam-components";

describe("ingreso: lectura y cuantitativo sin preguntas básicas", () => {
  const comps = examComponents("ingreso-docente");
  it("cada bloque de 25 reparte niveles 20/50/30 y claves equilibradas", () => {
    for (const id of ["lectura", "cuantitativo"]) {
      const c = comps.find(x => x.id === id)!;
      expect(c.questions).toHaveLength(25);
      expect([1, 2, 3, 4].map(l => c.questions.filter(q => q.level === l).length), id).toEqual([0, 5, 13, 7]);
      for (const k of [0, 1, 2, 3]) expect(c.questions.filter(q => q.correct === k).length, id).toBeGreaterThanOrEqual(6);
    }
    expect(comps.find(x => x.id === "repaso")).toBeUndefined();
  });
});
