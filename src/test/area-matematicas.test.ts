// Matemáticas (19 dic 2026): todo en la carpeta del área: 10 gratis, generales 110 (LC 15, RC 15, blandas 40, psicotécnica 40), 4 pensamientos × 30 y enseñanza 3 × 20.
import { describe, expect, it } from "vitest";
import { AREA_TESTS, blocksOf, examComponents } from "@/lib/exam-components";
import { buildPublicBank } from "@/lib/public-bank";
import { carpetasOf, outlineOf } from "@/lib/public-bank-data";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("prueba por área Matemáticas (ingreso)", () => {
  const area = AREA_TESTS["ingreso-docente"].find(a => a.id === "matematicas")!;
  it("tiene 300 preguntas en un solo lugar: gratis, generales, pensamientos, enseñanza y psicotécnica", () => {
    expect(area.questions).toHaveLength(300);
    expect(new Set(area.questions.map(q => q.id)).size).toBe(300);
    const b = blocksOf(area);
    expect(b[0]!.label).toBe("Bloque 1: Prueba gratis");
    expect(b[0]!.questions.every(q => q.id.startsWith("mat-g-"))).toBe(true);
    const comp = outlineOf("ingreso-docente").find(c => c.id === "matematicas")!;
    const carpetas = carpetasOf(comp)!;
    expect(carpetas.map(c => [c.title, c.count])).toEqual([
      ["Lectura crítica", 15], ["Razonamiento cuantitativo", 15], ["Competencias blandas", 40],
      ["Pensamiento numérico y sistemas numéricos", 30], ["Pensamiento espacial y métrico", 30],
      ["Pensamiento aleatorio y sistemas de datos", 30], ["Pensamiento variacional y sistemas algebraicos", 30],
      ["Planeación y didáctica del área", 20], ["Evaluación formativa", 20],
      ["Inclusión, ruralidad y convivencia en el aula", 20], ["Prueba psicotécnica", 40]
    ]);
    for (const bl of b.slice(1)) {
      const base = bl.label.replace(/^Bloque \d+: /, "").replace(/ · bloque \d+$/, "");
      for (const q of bl.questions) expect(q.competency, q.id).toContain(base);
    }
  });
  it("cumple la regla de construcción y cita su fundamento con enlace", () => {
    let longest = 0;
    for (const q of area.questions) {
      const ctx = q.context ?? "";
      expect(words(ctx), q.id).toBeGreaterThanOrEqual(8);
      expect(words(ctx), q.id).toBeLessThanOrEqual(/«/.test(ctx) ? 90 : q.figure ? 80 : 60);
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
      expect(q.reference, q.id).toMatch(/https?:\/\//);
    }
    expect(longest / area.questions.length).toBeLessThan(0.4);
  });
  it("el perfil de ingreso para Matemáticas suma 510 preguntas (160 comunes, 50 pedagógicas y 300 del área)", () => {
    const comps = examComponents("ingreso-docente");
    const n = comps.filter(c => c.group !== "areas").reduce((a, c) => a + c.questions.length, 0);
    expect(n + area.questions.length).toBe(510);
  });
  it("aparece en el perfil de ingreso y solo 10 preguntas son gratis", () => {
    expect(examComponents("ingreso-docente").some(c => c.id === "matematicas" && c.group === "areas")).toBe(true);
    const free = buildPublicBank().areaFree["ingreso-docente"]!["matematicas"]!;
    expect(free).toHaveLength(10);
    expect(free.every(q => q.id.startsWith("mat-g-"))).toBe(true);
  });
});
