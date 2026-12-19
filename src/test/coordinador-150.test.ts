// Coordinador · banco de 150 preguntas (Enadis, 19 dic 2026): una carpeta de 20 por componente + 30 de juicio situacional.
import { describe, expect, it } from "vitest";
import { blocksOf, examComponents } from "@/lib/exam-components";
import { bankForVersion, timedBank } from "@/lib/simulation-bank";
import { COORD_COMPORTAMENTALES, COORD_DISTRIBUCION } from "@/components/profile-structure";

const words = (s: string) => s.trim().split(/\s+/).length;
const comps = examComponents("coordinador");
const CARPETAS = ["lectura", "cuantitativo", "directiva", "academica", "comunitaria", "administrativa"];
const aptComps = comps.filter(c => CARPETAS.includes(c.id));
const apt = { questions: aptComps.flatMap(c => c.questions) };
const com = comps.find(c => c.id === "comportamentales")!;

describe("coordinador: estructura de 150 preguntas", () => {
  it("una carpeta de 20 por componente (2 bloques de 10) y 30 comportamentales (3 bloques de 10)", () => {
    expect(comps.filter(c => c.group !== "areas").map(c => c.id)).toEqual([...CARPETAS, "comportamentales"]);
    for (const c of aptComps) {
      expect(blocksOf(c).map(b => b.questions.length), c.id).toEqual([10, 10]);
      expect(new Set(c.questions.map(q => q.competency)).size, c.id).toBe(1);
      expect(c.group).toBe("comunes");
    }
    expect(com.group).toBe("pedagogicas");
    expect(blocksOf(com).map(b => b.questions.length)).toEqual([10, 10, 10]);
    const ids = [...apt.questions, ...com.questions].map(q => q.id);
    expect(new Set(ids).size).toBe(150);
  });
  it("cada bloque: cada clave de 1 a 4 veces, solo avanzado y experto, ordenadas por nivel", () => {
    for (const c of [...aptComps, com]) for (const b of blocksOf(c)) {
      for (const k of [0, 1, 2, 3]) { const n = b.questions.filter(q => q.correct === k).length; expect(n, b.id).toBeGreaterThanOrEqual(1); expect(n, b.id).toBeLessThanOrEqual(4); }
      expect([1, 2].map(l => b.questions.filter(q => q.level === l).length), b.id).toEqual([0, 0]);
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
    expect(longest / 150).toBeLessThan(0.4);
  });
});

describe("coordinador: la pestaña «Estructura de la prueba» muestra los conteos reales", () => {
  it("cada componente coincide con el banco publicado", () => {
    const qs = apt.questions;
    const real: Record<string, number> = {};
    for (const q of qs) { const k = q.competency.replace(/^Conocimientos del cargo: g/, "G"); real[k] = (real[k] ?? 0) + 1; }
    expect(Object.fromEntries(COORD_DISTRIBUCION.map(r => [r.componente, r.preguntas]))).toEqual(real);
    expect(examComponents("coordinador").find(c => c.id === "comportamentales")!.questions).toHaveLength(COORD_COMPORTAMENTALES);
  });
});

describe("coordinador: simulacro con tiempo (19 dic 2026)", () => {
  it("40 preguntas del banco: 5 por componente y 10 comportamentales, sin repetir la prueba gratis", () => {
    const t = timedBank("coordinador").questions;
    expect(t).toHaveLength(40);
    expect(new Set(t.map(q => q.id)).size).toBe(40);
    const c: Record<string, number> = {}; for (const q of t) c[q.competency] = (c[q.competency] ?? 0) + 1;
    expect(Object.values(c).sort()).toEqual([10, 5, 5, 5, 5, 5, 5].sort());
    for (const k of [0, 1, 2, 3]) expect(t.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(8);
    expect(t.every(q => q.id.startsWith("coo-100-"))).toBe(true);
    expect(bankForVersion("coordinador", "practice-v3").questions.map(q => q.id)).toEqual(t.map(q => q.id));
  });
});
