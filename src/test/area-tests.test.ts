import { describe, expect, it } from "vitest";
import { AREA_TESTS, blocksOf, examComponents, AREA_TESTS_BASE_INGRESO, ASCENSO_AREAS_PROPIAS } from "@/lib/exam-components";

const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

// Las áreas de 30 preguntas y 4 opciones. Educación física (40 preguntas, 3 opciones) tiene su propia prueba abajo.
describe.each(AREA_TESTS_BASE_INGRESO.filter(a => a.id !== "educacion-fisica" && a.id !== "preescolar" && a.id !== "primaria" && a.id !== "orientador" && a.id !== "sociales" && a.id !== "matematicas" && a.id !== "economicas" && a.id !== "ingles" && a.id !== "lengua" && a.id !== "naturales" && a.id !== "filosofia" && a.id !== "artistica" && a.id !== "tecnologia" && a.id !== "etica" && a.id !== "religion").map(a => [a.title, a] as const))("prueba por área %s (ingreso)", (_, area) => {
  it("tiene 30 preguntas, 3 bloques de 10 y estructura completa", () => {
    expect(area.questions).toHaveLength(30);
    expect(blocksOf(area).map(b => b.questions.length)).toEqual([10, 10, 10]);
    expect(new Set(area.questions.map(q => q.id)).size).toBe(30);
    for (const q of area.questions) {
      expect(q.context?.length ?? 0, q.id).toBeGreaterThan(120);
      expect(q.prompt.trim().endsWith("?"), q.id).toBe(true);
      expect(new Set(q.options).size, q.id).toBe(4);
    }
  });
  it("claves balanceadas y sin pista de extensión en opciones de texto", () => {
    for (const k of [0, 1, 2, 3]) expect(area.questions.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(6);
    for (const q of area.questions) {
      const lens = q.options.map(o => o.length);
      if (lens[q.correct]! <= 20) continue; // respuestas numéricas cortas
      const others = lens.filter((_, i) => i !== q.correct);
      expect(Math.min(...others) / lens[q.correct]!, q.id).toBeGreaterThanOrEqual(0.75);
      expect(lens[q.correct]! / Math.max(...others), q.id).toBeLessThanOrEqual(1.15);
    }
  });
  it("la dificultad no baja de un bloque al siguiente y aparece en el simulacro", () => {
    const b = blocksOf(area).map(x => avg(x.questions.map(q => q.level ?? 0)));
    for (let i = 1; i < b.length; i++) expect(b[i]!).toBeGreaterThanOrEqual(b[i - 1]!);
    expect(examComponents("ingreso-docente").some(c => c.id === area.id && c.group === "areas")).toBe(true);
  });
});

// Educación física: banco de Enadis Vargas, 40 preguntas en 10 casos de 4, con cuatro opciones (A, B, C, D).
describe.each(["ascenso-reubicacion"] as const)("prueba por área Educación física (%s)", profile => {
  const area = (profile === "ascenso-reubicacion" ? ASCENSO_AREAS_PROPIAS : AREA_TESTS[profile]).find(a => a.id === "educacion-fisica")!;
  it("tiene 40 preguntas, 4 bloques de 10 y cuatro opciones distintas", () => {
    expect(area.questions).toHaveLength(40);
    expect(blocksOf(area).map(b => b.questions.length)).toEqual([10, 10, 10, 10]);
    expect(new Set(area.questions.map(q => q.id)).size).toBe(40);
    for (const q of area.questions) {
      expect(q.context?.length ?? 0, q.id).toBeGreaterThan(100); // los casos 7 y 8 del banco original son breves
      expect(new Set(q.options).size, q.id).toBe(4);
    }
  });
  it("respeta la hoja de respuestas, 10 claves por letra, y la correcta no se delata por su extensión", () => {
    expect(area.questions.map(q => "ABCD"[q.correct]).join("")).toBe("BDBCABDACADBADCCABDBCDACCDADABDACCABBDCB");
    for (const k of [0, 1, 2, 3]) expect(area.questions.filter(q => q.correct === k)).toHaveLength(10);
    let longest = 0;
    for (const q of area.questions) {
      const lens = q.options.map(o => o.length);
      const others = lens.filter((_, i) => i !== q.correct);
      if (others.every(l => lens[q.correct]! > l)) longest++;
      if (lens[q.correct]! <= 20) continue;
      expect(Math.min(...others) / lens[q.correct]!, q.id).toBeGreaterThanOrEqual(0.75);
      expect(lens[q.correct]! / Math.max(...others), q.id).toBeLessThanOrEqual(1.15);
    }
    expect(longest / area.questions.length).toBeLessThanOrEqual(0.4);
  });
  it("aparece en el perfil", () => {
    expect(examComponents(profile).some(c => c.id === "educacion-fisica" && c.group === "areas")).toBe(true);
  });
});
