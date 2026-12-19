// Preescolar · saberes disciplinares: 100 preguntas en 4 bloques de 25, uno por grupo de ejes del documento de Enadis.
import { describe, expect, it } from "vitest";
import { AREA_TESTS, blocksOf, examComponents, AREA_TESTS_BASE_INGRESO } from "@/lib/exam-components";
import { buildPublicBank } from "@/lib/public-bank";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("prueba por área Preescolar (ingreso)", () => {
  const area = AREA_TESTS_BASE_INGRESO.find(a => a.id === "preescolar")!;
  it("tiene 100 preguntas en 4 bloques de 25 con nombre de componente", () => {
    expect(area.questions).toHaveLength(100);
    const blocks = blocksOf(area);
    expect(blocks.map(b => b.questions.length)).toEqual([25, 25, 25, 25]);
    expect(blocks.every(b => /^Bloque \d: /.test(b.label))).toBe(true);
    expect(new Set(area.questions.map(q => q.id)).size).toBe(100);
  });
  it("estructura completa, claves equilibradas por bloque y sin pista de extensión", () => {
    for (const q of area.questions) {
      expect(q.context?.length ?? 0, q.id).toBeGreaterThan(80);
      // Regla de extensión para simulacros en línea (18 dic 2026).
      expect(words(q.context ?? ""), q.id).toBeLessThanOrEqual(60);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      const w = q.options.map(words);
      expect(Math.min(...w), q.id).toBeGreaterThanOrEqual(8);
      expect(Math.max(...w), q.id).toBeLessThanOrEqual(18);
      expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
      expect(q.prompt.trim().endsWith("?"), q.id).toBe(true);
      expect(new Set(q.options).size, q.id).toBe(4);
      expect(q.explanation.length, q.id).toBeGreaterThan(80);
      expect(q.reference, q.id).toMatch(/https?:\/\//);
      const lens = q.options.map(o => o.length);
      const others = lens.filter((_, i) => i !== q.correct);
      expect(Math.min(...others) / lens[q.correct]!, q.id).toBeGreaterThanOrEqual(0.75);
      expect(lens[q.correct]! / Math.max(...others), q.id).toBeLessThanOrEqual(1.15);
    }
    for (const b of blocksOf(area)) for (const k of [0, 1, 2, 3]) expect(b.questions.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(6);
  });
  it("aparece en el perfil y solo 10 preguntas son gratis", () => {
    expect(examComponents("ingreso-docente").some(c => c.id === "preescolar" && c.group === "areas")).toBe(true);
    const pb = buildPublicBank();
    expect(pb.areaFree["ingreso-docente"]!["preescolar"]).toHaveLength(10);
    expect(pb.areaFree["ingreso-docente"]!["matematicas"]).toHaveLength(10);
  });
});
