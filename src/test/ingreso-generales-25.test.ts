// Ingreso docente · bloque de lectura crítica: 25 preguntas con la regla de extensión (Enadis, 18 dic 2026).
import { describe, expect, it } from "vitest";
import { examComponents } from "@/lib/exam-components";

const words = (s: string) => s.trim().split(/\s+/).length;

for (const [id, lim] of [["lectura", 90], ["cuantitativo", 80], ["ensenar", 60], ["evaluar", 60]] as const)
describe(`ingreso docente: ${id} en un bloque de 25`, () => {
  const lcAll = examComponents("ingreso-docente").find(c => c.id === id)!;
  // Bloque 1: las 25 de siempre. Bloque 2 (19 dic 2026): 15 del banco de Sociales de Enadis, carpeta común.
  const lc = { ...lcAll, questions: lcAll.questions.slice(0, 25) };
  it.runIf(id === "lectura" || id === "cuantitativo")("su bloque 2 trae las 15 preguntas comunes del banco de Sociales", () => { expect(lcAll.questions.slice(25, 40)).toHaveLength(15); expect(lcAll.questions.slice(25, 40).every(q => q.id.startsWith("soc-130-"))).toBe(true); expect(lcAll.questions.slice(40).every(q => q.id.startsWith("mat-com-"))).toBe(true); });
  it("tiene 25 preguntas únicas, claves equilibradas", () => {
    expect(lc.questions).toHaveLength(25);
    expect(new Set(lc.questions.map(q => q.id)).size).toBe(25);
    for (const k of [0, 1, 2, 3]) expect(lc.questions.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(6);
  });
  it("cumple la regla de extensión", () => {
    for (const q of lc.questions) {
      expect(words(q.context ?? ""), q.id).toBeLessThanOrEqual(lim);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      const w = q.options.map(words);
      expect(Math.min(...w), q.id).toBeGreaterThanOrEqual(8);
      expect(Math.max(...w), q.id).toBeLessThanOrEqual(18);
      expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
    }
  });
});

describe("ingreso docente: didáctica y currículo", () => {
  const c = examComponents("ingreso-docente").find(x => x.id === "ensenar")!;
  it("reparte los niveles 20/50/30 y no nombra municipios", () => {
    expect([2, 3, 4].map(l => c.questions.filter(q => q.level === l).length)).toEqual([5, 13, 7]);
    for (const q of c.questions) expect(q.context ?? "", q.id).not.toMatch(/Montería|Sincelejo|Cereté|Magangué|Quibdó|Boyacá|Pasto|Florencia|Corozal|Tierralta/);
  });
});

describe("ingreso docente: evaluación y normatividad", () => {
  const comps = examComponents("ingreso-docente");
  const c = comps.find(x => x.id === "evaluar")!;
  it("reparte los niveles 20/50/30 y no nombra municipios", () => {
    expect([2, 3, 4].map(l => c.questions.filter(q => q.level === l).length)).toEqual([5, 13, 7]);
    for (const q of c.questions) expect(q.context ?? "", q.id).not.toMatch(/Montería|Sincelejo|Cereté|Lorica|Sahagún|Corozal|Cali\b|Bucaramanga|Tunja|Ibagué|Neiva|Tolú|Bogotá/);
  });
  it("los 4 bloques de 25 no repiten preguntas y la práctica adicional no las duplica", () => {
    const ids = ["lectura", "cuantitativo", "ensenar", "evaluar"].flatMap(id => comps.find(x => x.id === id)!.questions.filter(q => !q.id.startsWith("soc-130-") && !q.id.startsWith("mat-com-")).map(q => q.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});
