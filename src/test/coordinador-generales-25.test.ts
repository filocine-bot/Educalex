// Coordinador · bloques de 25 de competencias generales (estructura de Enadis, 18 dic 2026).
import { describe, expect, it } from "vitest";
import { examComponents } from "@/lib/exam-components";

const words = (s: string) => s.trim().split(/\s+/).length;

for (const [id, lim] of [["lectura", 90], ["cuantitativo", 80]] as const)
describe(`coordinador: ${id} en un bloque de 25`, () => {
  const c = examComponents("coordinador").find(x => x.id === id)!;
  it("tiene 25 preguntas únicas, claves equilibradas", () => {
    expect(c.questions).toHaveLength(25);
    expect(new Set(c.questions.map(q => q.id)).size).toBe(25);
    for (const k of [0, 1, 2, 3]) expect(c.questions.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(6);
  });
  it("cumple la regla de extensión", () => {
    for (const q of c.questions) {
      expect(words(q.context ?? ""), q.id).toBeLessThanOrEqual(lim);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      const w = q.options.map(words);
      expect(Math.min(...w), q.id).toBeGreaterThanOrEqual(8);
      expect(Math.max(...w), q.id).toBeLessThanOrEqual(18);
      expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
    }
  });
});
