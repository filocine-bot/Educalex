// Ingreso docente · bloque de lectura crítica: 25 preguntas con la regla de extensión (Enadis, 18 dic 2026).
import { describe, expect, it } from "vitest";
import { examComponents } from "@/lib/exam-components";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("ingreso docente: lectura crítica en un bloque de 25", () => {
  const lc = examComponents("ingreso-docente").find(c => c.id === "lectura")!;
  it("tiene 25 preguntas únicas, claves equilibradas", () => {
    expect(lc.questions).toHaveLength(25);
    expect(new Set(lc.questions.map(q => q.id)).size).toBe(25);
    for (const k of [0, 1, 2, 3]) expect(lc.questions.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(6);
  });
  it("cumple la regla de extensión", () => {
    for (const q of lc.questions) {
      expect(words(q.context ?? ""), q.id).toBeLessThanOrEqual(90);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      const w = q.options.map(words);
      expect(Math.min(...w), q.id).toBeGreaterThanOrEqual(8);
      expect(Math.max(...w), q.id).toBeLessThanOrEqual(18);
      expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
    }
  });
});
