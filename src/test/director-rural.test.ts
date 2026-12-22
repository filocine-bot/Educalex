// Director rural (21 dic 2026): carpeta de 410 preguntas (10 gratis + 400) dentro del perfil de rector, con la regla maestra DCE.
import { describe, expect, it } from "vitest";
import { blocksOf, examComponents } from "@/lib/exam-components";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("carpeta Director rural en el perfil de rector", () => {
  const c = examComponents("rector").find(x => x.id === "director-rural")!;
  it("410 preguntas: prueba gratis de 10 y bloques de 10 a 13, cada uno de una sola competencia", () => {
    expect(c).toBeDefined();
    expect(c.questions).toHaveLength(410);
    expect(c.free).toHaveLength(10);
    expect(new Set(c.questions.map(q => q.id)).size).toBe(c.questions.length);
    const bloques = blocksOf(c);
    expect(bloques.every(b => b.questions.length >= 10 && b.questions.length <= 13)).toBe(true);
    expect(bloques.reduce((n, b) => n + b.questions.length, 0)).toBe(c.questions.length);
    for (const b of bloques.slice(1)) {
      expect(new Set(b.questions.map(q => q.competency)).size, b.id).toBe(1);
      for (const k of [0, 1, 2, 3]) { const n = b.questions.filter(q => q.correct === k).length; expect(n, b.id).toBeGreaterThanOrEqual(1); expect(n, b.id).toBeLessThanOrEqual(4); }
      const lv = b.questions.map(q => q.level ?? 0);
      expect(lv, b.id).toEqual([...lv].sort((x, y) => x - y));
    }
    // El banco de 400 del rector no cambia.
    expect(examComponents("rector").filter(x => x.group !== "areas" && x.id !== "director-rural").flatMap(x => x.questions)).toHaveLength(400);
  });
  it("cumple la regla maestra DCE y cita su fundamento con enlace", () => {
    let longest = 0; const keys = [0, 0, 0, 0];
    for (const q of c.questions) {
      const ctx = q.context ?? "";
      keys[q.correct]!++;
      expect(words(ctx), q.id).toBeGreaterThanOrEqual(60);
      expect(words(ctx), q.id).toBeLessThanOrEqual(90);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      expect(q.prompt.trim().endsWith("?"), q.id).toBe(true);
      expect(new Set(q.options).size, q.id).toBe(4);
      const w = q.options.map(words);
      expect(Math.min(...w), q.id).toBeGreaterThanOrEqual(8);
      expect(Math.max(...w), q.id).toBeLessThanOrEqual(18);
      expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
      const l = q.options.map(o => o.length), others = l.filter((_, i) => i !== q.correct);
      expect(Math.min(...others) / l[q.correct]!, q.id).toBeGreaterThanOrEqual(0.75);
      expect(l[q.correct]! / Math.max(...others), q.id).toBeLessThanOrEqual(1.15);
      if (l[q.correct]! > Math.max(...others)) longest++;
      expect(q.reference, q.id).toMatch(/https?:\/\//);
      expect(q.explanation, q.id).toContain("Por qué fallan las otras");
    }
    expect(longest / c.questions.length).toBeLessThan(0.4);
    for (const k of keys) { expect(k / c.questions.length).toBeGreaterThanOrEqual(0.23); expect(k / c.questions.length).toBeLessThanOrEqual(0.27); }
  });
});
