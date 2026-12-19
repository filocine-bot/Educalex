// Orientación escolar: 100 preguntas en 4 bloques de 25, con la regla de construcción de contextos de Enadis (18 dic 2026).
import { describe, expect, it } from "vitest";
import { AREA_TESTS, blocksOf, examComponents } from "@/lib/exam-components";
import { buildPublicBank } from "@/lib/public-bank";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("prueba por área Orientación escolar (ingreso)", () => {
  const area = AREA_TESTS["ingreso-docente"].find(a => a.id === "orientador")!;
  it("tiene 100 preguntas en 4 bloques de 25 con nombre de componente", () => {
    expect(area.questions).toHaveLength(100);
    expect(blocksOf(area).map(b => b.questions.length)).toEqual([25, 25, 25, 25]);
    expect(new Set(area.questions.map(q => q.id)).size).toBe(100);
  });
  it("niveles 20 % intermedio, 50 % avanzado y 30 % experto", () => {
    const n = (l: number) => area.questions.filter(q => q.level === l).length;
    expect([n(2), n(3), n(4)]).toEqual([20, 50, 30]);
  });
  it("situación problema, opciones homogéneas (±10 % en palabras) y fundamento con enlace", () => {
    for (const q of area.questions) {
      // Regla de extensión para simulacros en línea (18 dic 2026).
      const ctx = q.context ?? "";
      const limit = ctx.includes("Afirmación:") ? 60 : /«|\(1\)/.test(ctx) ? 90 : q.figure ? 80 : 60;
      expect(words(ctx), q.id).toBeGreaterThanOrEqual(15);
      expect(words(ctx), q.id).toBeLessThanOrEqual(limit);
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
    for (const b of blocksOf(area)) for (const k of [0, 1, 2, 3]) expect(b.questions.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(6);
  });
  it("aparece en el perfil de ingreso y solo 10 preguntas son gratis", () => {
    expect(examComponents("ingreso-docente").some(c => c.id === "orientador" && c.group === "areas")).toBe(true);
    expect(buildPublicBank().areaFree["ingreso-docente"]!["orientador"]).toHaveLength(10);
  });
});

describe("orientación escolar: componentes y límite del cargo", () => {
  const area = AREA_TESTS["ingreso-docente"].find(a => a.id === "orientador")!;
  it("reparte los siete componentes 15/20/10/15/15/15/10", () => {
    const n = (s: string) => area.questions.filter(q => q.competency.includes(s)).length;
    expect([n("Desarrollo humano"), n("Convivencia"), n("socioocupacional"), n("inclusiva"), n("Familias"), n("Proyectos transversales"), n("gestión institucional")]).toEqual([15, 20, 10, 15, 15, 15, 10]);
  });
});
