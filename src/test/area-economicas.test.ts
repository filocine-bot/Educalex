// Ciencias económicas y políticas (20 dic 2026), nivel experto: 410 en la carpeta del área.
// Regla maestra DCE (20 dic 2026): contexto propio de 60-90 palabras y psicotécnica con enunciado único.
import { describe, expect, it } from "vitest";
import { AREA_TESTS, blocksOf, examComponents } from "@/lib/exam-components";
import { buildPublicBank } from "@/lib/public-bank";
import { carpetasOf, outlineOf } from "@/lib/public-bank-data";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("prueba por área Ciencias económicas y políticas (ingreso)", () => {
  const area = AREA_TESTS["ingreso-docente"].find(a => a.id === "economicas")!;
  it("tiene 410 preguntas en un solo lugar", () => {
    expect(area.questions).toHaveLength(410);
    expect(new Set(area.questions.map(q => q.id)).size).toBe(410);
    const b = blocksOf(area);
    expect(b[0]!.label).toBe("Bloque 1: Prueba gratis");
    expect(b[0]!.questions.every(q => q.id.startsWith("eco-g-"))).toBe(true);
    const comp = outlineOf("ingreso-docente").find(c => c.id === "economicas")!;
    const carpetas = carpetasOf(comp)!;
    expect(carpetas.map(c => [c.title, c.count])).toEqual([
      ["Lectura crítica", 40], ["Razonamiento cuantitativo", 40], ["Competencias blandas", 60],
      ["Economía", 48], ["Política", 48], ["Investigación científica social", 24],
      ["Planeación de la práctica educativa", 28], ["Desarrollo de la práctica educativa", 28],
      ["Seguimiento y mejora de la práctica educativa", 24], ["Prueba psicotécnica", 60]
    ]);
    for (const bl of b.slice(1)) {
      const base = bl.label.replace(/^Bloque \d+: /, "").replace(/ · bloque \d+$/, "");
      for (const q of bl.questions) expect(q.competency, q.id).toContain(base);
    }
  });
  it("cumple la regla de construcción y cita su fundamento con enlace", () => {
    let longest = 0;
    const keys = [0, 0, 0, 0];
    const contexts = new Set<string>();
    for (const q of area.questions) {
      const ctx = q.context ?? "";
      keys[q.correct]!++;
      contexts.add(ctx);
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
      expect(q.reference, q.id).toMatch(/https?:\/\//);
    }
    expect(longest / area.questions.length).toBeLessThan(0.4);
    for (const k of keys) expect(k).toBeGreaterThanOrEqual(100);
    expect(contexts.size).toBe(410);
    for (const q of area.questions.filter(x => x.competency.startsWith("Prueba psicotécnica")))
      expect(q.prompt).toBe("¿Cuál es la actuación MÁS pertinente en esta situación?");
  });
  it("aparece en el perfil de ingreso y solo 10 preguntas son gratis", () => {
    expect(examComponents("ingreso-docente").some(c => c.id === "economicas" && c.group === "areas")).toBe(true);
    const free = buildPublicBank().areaFree["ingreso-docente"]!["economicas"]!;
    expect(free).toHaveLength(10);
    expect(free.every(q => q.id.startsWith("eco-g-"))).toBe(true);
  });
});
