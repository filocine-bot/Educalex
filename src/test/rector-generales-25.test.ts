// Rector · bloques de 25 de competencias generales (estructura de Enadis, 18 dic 2026).
import { describe, expect, it } from "vitest";
import { examComponents } from "@/lib/exam-components";

const words = (s: string) => s.trim().split(/\s+/).length;

for (const [id, lim] of [["lectura", 90], ["cuantitativo", 80], ["ensenar", 60], ["evaluar", 60]] as const)
describe(`rector: ${id} en un bloque de 25`, () => {
  const c = examComponents("rector").find(x => x.id === id)!;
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


describe("rector: bloques pedagógicos", () => {
  const comps = examComponents("rector");
  it("didáctica y evaluación solo avanzado y experto (Enadis, 19 dic 2026), sin municipios ni repeticiones", () => {
    for (const id of ["ensenar", "evaluar"]) {
      const c = comps.find(x => x.id === id)!;
      expect([2, 3, 4].map(l => c.questions.filter(q => q.level === l).length), id).toEqual([0, 13, 12]);
      for (const q of c.questions) expect(q.context ?? "", q.id).not.toMatch(/Montería|Sincelejo|Cereté|Lorica|Sahagún|Corozal|Tierralta|Magangué|Neiva|Tunja|Sogamoso|Pamplona|Soledad|Bucaramanga|Cartagena|Ibagué/);
    }
    const ids = comps.filter(c => c.group !== "areas").flatMap(c => c.questions.map(q => q.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("rector: lectura y cuantitativo sin preguntas básicas", () => {
  const comps = examComponents("rector");
  it("cada bloque reparte niveles 20/50/30 (sin nivel básico)", () => {
    for (const id of ["lectura", "cuantitativo"]) {
      const c = comps.find(x => x.id === id)!;
      expect([1, 2, 3, 4].map(l => c.questions.filter(q => q.level === l).length), id).toEqual([0, 0, 13, 12]);
    }
  });
});
