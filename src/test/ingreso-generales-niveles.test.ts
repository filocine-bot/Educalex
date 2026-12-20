// Ingreso · lectura crítica y razonamiento cuantitativo sin preguntas básicas (Enadis, 18 dic 2026).
import { describe, expect, it } from "vitest";
import { examComponents } from "@/lib/exam-components";

describe("ingreso: lectura y cuantitativo sin preguntas básicas", () => {
  const comps = examComponents("ingreso-docente");
  it("cada bloque de 25 reparte niveles 20/50/30 y claves equilibradas", () => {
    for (const id of ["lectura", "cuantitativo"]) {
      const c0 = comps.find(x => x.id === id)!;
      const c = { ...c0, questions: c0.questions.filter(q => !q.id.startsWith("soc-130-") && !q.id.startsWith("mat-com-")) };
      expect(c.questions).toHaveLength(25);
      expect([1, 2, 3, 4].map(l => c.questions.filter(q => q.level === l).length), id).toEqual([0, 5, 13, 7]);
      for (const k of [0, 1, 2, 3]) expect(c.questions.filter(q => q.correct === k).length, id).toBeGreaterThanOrEqual(6);
    }
    expect(comps.find(x => x.id === "repaso")).toBeUndefined();
  });
});

describe("competencias blandas y bloques de 25 (Enadis, 18 dic 2026)", () => {
  const words = (s: string) => s.trim().split(/\s+/).length;
  it.each(["ingreso-docente"] as const)("%s: blandas cumple la regla de extensión, sin municipios ni práctica adicional", p => {
    const comps = examComponents(p);
    expect(comps.find(c => c.id === "convivencia")).toBeUndefined();
    for (const id of ["lectura", "cuantitativo"]) expect(comps.find(c => c.id === id)!.blockSize).toBe(25);
    for (const q of comps.find(c => c.id === "blandas")!.questions) {
      const W = q.options.map(words);
      expect(Math.min(...W), q.id).toBeGreaterThanOrEqual(8);
      expect(Math.max(...W) / Math.min(...W), q.id).toBeLessThanOrEqual(1.1);
      expect(q.context ?? "", q.id).not.toMatch(/Cartagena|Pasto|Riohacha|Buenaventura/);
    }
  });
});
