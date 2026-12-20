// Primaria (20 dic 2026), nivel experto: 410 en la carpeta del área, con la regla maestra DCE (contextos de 60 a 90 palabras).
import { describe, expect, it } from "vitest";
import { AREA_TESTS, blocksOf, examComponents } from "@/lib/exam-components";
import { buildPublicBank } from "@/lib/public-bank";
import { carpetasOf, outlineOf } from "@/lib/public-bank-data";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("prueba por área Primaria (ingreso)", () => {
  const area = AREA_TESTS["ingreso-docente"].find(a => a.id === "primaria")!;
  it("tiene 410 preguntas en un solo lugar", () => {
    expect(area.questions).toHaveLength(410);
    expect(new Set(area.questions.map(q => q.id)).size).toBe(410);
    const b = blocksOf(area);
    expect(b[0]!.label).toBe("Bloque 1: Prueba gratis");
    expect(b[0]!.questions.every(q => q.id.startsWith("pri-g-"))).toBe(true);
    const comp = outlineOf("ingreso-docente").find(c => c.id === "primaria")!;
    const carpetas = carpetasOf(comp)!;
    expect(carpetas.map(c => [c.title, c.count])).toEqual([
      ["Lectura crítica", 40], ["Razonamiento cuantitativo", 40], ["Competencias blandas", 60],
      ["Matemáticas", 50], ["Lengua castellana", 50],
      ["Ciencias naturales y tecnología", 50], ["Sociales, ciudadanía, inglés y artística", 50],
      ["Prueba psicotécnica", 60]
    ]);
    for (const bl of b.slice(1)) {
      const base = bl.label.replace(/^Bloque \d+: /, "").replace(/ · bloque \d+$/, "");
      for (const q of bl.questions) expect(q.competency, q.id).toContain(base);
    }
    // Las 100 preguntas anteriores siguen en el banco (mismos identificadores y figuras).
    for (let i = 1; i <= 100; i++) expect(area.questions.some(q => q.id === `pri-dis-${i}`)).toBe(true);
    expect(area.questions.filter(q => q.figure).length).toBe(17);
  });
  it("cumple la regla maestra y cita su fundamento con enlace", () => {
    let longest = 0;
    const keys = [0, 0, 0, 0];
    for (const q of area.questions) {
      const ctx = q.context ?? "";
      expect(words(ctx), q.id).toBeGreaterThanOrEqual(60);
      expect(words(ctx), q.id).toBeLessThanOrEqual(90);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      expect(q.prompt.trim().endsWith("?"), q.id).toBe(true);
      expect(new Set(q.options).size, q.id).toBe(4);
      const w = q.options.map(words);
      expect(Math.min(...w), q.id).toBeGreaterThanOrEqual(8);
      expect(Math.max(...w), q.id).toBeLessThanOrEqual(18);
      expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
      const l = q.options.map(o => o.length);
      const others = l.filter((_, i) => i !== q.correct);
      expect(Math.min(...others) / l[q.correct]!, q.id).toBeGreaterThanOrEqual(0.75);
      expect(l[q.correct]! / Math.max(...others), q.id).toBeLessThanOrEqual(1.15);
      if (l[q.correct]! > Math.max(...others)) longest++;
      keys[q.correct]!++;
      expect(q.reference, q.id).toMatch(/https?:\/\//);
      expect(q.explanation.length, q.id).toBeGreaterThan(80);
    }
    expect(longest / area.questions.length).toBeLessThan(0.4);
    for (const k of keys) expect(k).toBeGreaterThanOrEqual(100);
  });
  it("aparece en el perfil de ingreso y solo 10 preguntas son gratis", () => {
    expect(examComponents("ingreso-docente").some(c => c.id === "primaria" && c.group === "areas")).toBe(true);
    const free = buildPublicBank().areaFree["ingreso-docente"]!["primaria"]!;
    expect(free).toHaveLength(10);
    expect(free.every(q => q.id.startsWith("pri-g-"))).toBe(true);
  });
});
