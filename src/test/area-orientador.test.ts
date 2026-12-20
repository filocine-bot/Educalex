// Docente orientador (psicoorientador): prueba gratis de 10 y carpetas del cargo en bloques de 10 (Enadis, 19 dic 2026).
import { describe, expect, it } from "vitest";
import { AREA_TESTS, blocksOf, examComponents } from "@/lib/exam-components";
import { buildPublicBank } from "@/lib/public-bank";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("prueba por área Orientación escolar (ingreso)", () => {
  const area = AREA_TESTS["ingreso-docente"].find(a => a.id === "orientador")!;
  it("prueba gratis de 10, cuatro carpetas del cargo de 20 y 30 comportamentales, en bloques de 10 con nombre", () => {
    expect(area.questions).toHaveLength(120);
    expect(blocksOf(area).map(b => b.questions.length)).toEqual(Array(12).fill(10));
    expect(new Set(area.questions.map(q => q.id)).size).toBe(120);
    expect(area.blockNames?.[0]).toBe("Prueba gratis");
    expect(area.blockNames).toHaveLength(12);
  });
  it("la prueba gratis es aparte y el resto es avanzado o experto", () => {
    const [free, ...rest] = blocksOf(area);
    expect(free!.questions.every(q => q.id.startsWith("ori-g-"))).toBe(true);
    for (const b of rest) expect(b.questions.every(q => (q.level ?? 0) >= 3), b.id).toBe(true);
  });
  it("situación problema, opciones homogéneas (±10 % en palabras) y fundamento con enlace", () => {
    for (const q of area.questions) {
      // Regla maestra DCE (20 dic 2026): contexto propio de 60-90 palabras.
      const ctx = q.context ?? "";
      expect(words(ctx), q.id).toBeGreaterThanOrEqual(60);
      expect(words(ctx), q.id).toBeLessThanOrEqual(90);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      for (const o of q.options) { expect(words(o), q.id).toBeGreaterThanOrEqual(8); expect(words(o), q.id).toBeLessThanOrEqual(18); }
      expect(q.prompt.trim().endsWith("?"), q.id).toBe(true);
      expect(new Set(q.options).size, q.id).toBe(4);
      const w = q.options.map(words);
      expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
      const l = q.options.map(o => o.length);
      const others = l.filter((_, i) => i !== q.correct);
      expect(Math.min(...others) / l[q.correct]!, q.id).toBeGreaterThanOrEqual(0.75);
      expect(l[q.correct]! / Math.max(...others), q.id).toBeLessThanOrEqual(1.15);
      expect(q.reference, q.id).toMatch(/https?:\/\//);
    }
    for (const b of blocksOf(area)) for (const k of [0, 1, 2, 3]) { const n = b.questions.filter(q => q.correct === k).length; expect(n, b.id).toBeGreaterThanOrEqual(1); expect(n, b.id).toBeLessThanOrEqual(4); }
    const longest = area.questions.filter(q => { const l = q.options.map(o => o.length); return l[q.correct]! > Math.max(...l.filter((_, i) => i !== q.correct)); }).length;
    expect(longest / area.questions.length).toBeLessThan(0.4);
  });
  it("cada pregunta tiene una situación propia", () => {
    expect(new Set(area.questions.map(q => q.context)).size).toBe(120);
  });
  it("aparece en el perfil de ingreso y solo 10 preguntas son gratis", () => {
    expect(examComponents("ingreso-docente").some(c => c.id === "orientador" && c.group === "areas")).toBe(true);
    expect(buildPublicBank().areaFree["ingreso-docente"]!["orientador"]).toHaveLength(10);
  });
});

describe("docente orientador: carpetas del cargo", () => {
  const area = AREA_TESTS["ingreso-docente"].find(a => a.id === "orientador")!;
  it("20 preguntas por carpeta del cargo y 30 comportamentales", () => {
    const n = (s: string) => area.questions.filter(q => !q.id.startsWith("ori-g-") && q.competency.includes(s)).length;
    expect([n("orientación y proyectos"), n("atención, inclusión y rutas"), n("registro, seguimiento"), n("familias y articulación"), n("Competencias comportamentales")]).toEqual([20, 20, 20, 20, 30]);
  });
});
