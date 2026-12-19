// Rector · banco de 130 preguntas (archivo de Enadis, 19 dic 2026): 4 bloques de 25 + 30 de juicio situacional.
import { describe, expect, it } from "vitest";
import { blocksOf, examComponents } from "@/lib/exam-components";
import { RECTOR_COMPORTAMENTALES, RECTOR_DISTRIBUCION } from "@/components/profile-structure";

const words = (s: string) => s.trim().split(/\s+/).length;
const comps = examComponents("rector");
const apt = comps.find(c => c.id === "aptitudes")!;
const com = comps.find(c => c.id === "comportamentales")!;

describe("rector: estructura de 130 preguntas", () => {
  it("4 bloques de 25 en aptitudes y 1 de 30 en comportamentales", () => {
    expect(comps.filter(c => c.group !== "areas").map(c => c.id)).toEqual(["aptitudes", "comportamentales"]);
    expect(blocksOf(apt).map(b => b.questions.length)).toEqual([25, 25, 25, 25]);
    expect(blocksOf(com).map(b => b.questions.length)).toEqual([30]);
    const ids = [...apt.questions, ...com.questions].map(q => q.id);
    expect(new Set(ids).size).toBe(130);
  });
  it("cada bloque: claves equilibradas y solo avanzado y experto, ordenadas por nivel", () => {
    for (const b of [...blocksOf(apt), ...blocksOf(com)]) {
      const n = b.questions.length, min = n === 25 ? 6 : 7;
      for (const k of [0, 1, 2, 3]) expect(b.questions.filter(q => q.correct === k).length, b.id).toBeGreaterThanOrEqual(min);
      expect([1, 2].map(l => b.questions.filter(q => q.level === l).length), b.id).toEqual([0, 0]);
      expect(b.questions.filter(q => q.level === 4).length, b.id).toBe(n === 25 ? 12 : 15);
      const lv = b.questions.map(q => q.level ?? 0);
      expect(lv, b.id).toEqual([...lv].sort((x, y) => x - y));
    }
  });
  it("cumple la regla de extensión y no nombra municipios", () => {
    let longest = 0;
    for (const q of [...apt.questions, ...com.questions]) {
      const ctx = q.context ?? "";
      expect(words(ctx), q.id).toBeLessThanOrEqual(ctx.includes("«") ? 90 : 60);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      const w = q.options.map(words), L: number[] = q.options.map(o => o.length), k = q.correct, Lk = L[k] ?? 0;
      const others = L.filter((_, i) => i !== k);
      expect(Math.min(...w), q.id).toBeGreaterThanOrEqual(8);
      expect(Math.max(...w), q.id).toBeLessThanOrEqual(18);
      expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
      expect(Math.min(...others) / Lk, q.id).toBeGreaterThanOrEqual(0.75);
      expect(Lk / Math.max(...others), q.id).toBeLessThanOrEqual(1.15);
      if (Lk > Math.max(...others)) longest++;
      expect(ctx, q.id).not.toMatch(/Montería|Sincelejo|Cereté|Lorica|Sahagún|Corozal|Tierralta|Magangué|Neiva|Tunja|Sogamoso|Pamplona|Soledad|Bucaramanga|Cartagena|Ibagué/);
    }
    expect(longest / 130).toBeLessThan(0.4);
  });
});

describe("rector: la pestaña «Estructura de la prueba» muestra los conteos reales", () => {
  it("cada componente coincide con el banco publicado", () => {
    const qs = examComponents("rector").find(c => c.id === "aptitudes")!.questions;
    const real: Record<string, number> = {};
    for (const q of qs) { const k = q.competency.replace(/^Conocimientos del cargo: g/, "G"); real[k] = (real[k] ?? 0) + 1; }
    expect(Object.fromEntries(RECTOR_DISTRIBUCION.map(r => [r.componente, r.preguntas]))).toEqual(real);
    expect(examComponents("rector").find(c => c.id === "comportamentales")!.questions).toHaveLength(RECTOR_COMPORTAMENTALES);
  });
});
