// Ciencias sociales (20 dic 2026), nivel experto, regla maestra DCE: todo en la carpeta del área (410): gratis 10, LC 40, RC 40, blandas 60, saber específico 128, enseñanza 72 y psicotécnica 60.
import { describe, expect, it } from "vitest";
import { AREA_TESTS, blocksOf, examComponents } from "@/lib/exam-components";
import { buildPublicBank } from "@/lib/public-bank";
import { carpetasOf, outlineOf } from "@/lib/public-bank-data";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("prueba por área Ciencias sociales (ingreso)", () => {
  const area = AREA_TESTS["ingreso-docente"].find(a => a.id === "sociales")!;
  it("tiene 410 preguntas en un solo lugar", () => {
    expect(area.questions).toHaveLength(410);
    expect(new Set(area.questions.map(q => q.id)).size).toBe(410);
    const b = blocksOf(area);
    expect(b[0]!.label).toBe("Bloque 1: Prueba gratis");
    expect(b[0]!.questions.every(q => q.id.startsWith("soc-g-"))).toBe(true);
    const comp = outlineOf("ingreso-docente").find(c => c.id === "sociales")!;
    const carpetas = carpetasOf(comp)!;
    expect(carpetas.map(c => [c.title, c.count])).toEqual([
      ["Lectura crítica", 40], ["Razonamiento cuantitativo", 40], ["Competencias blandas", 60],
      ["Pensamiento social", 42],
      ["Interpretación y análisis de perspectivas", 43], ["Pensamiento reflexivo y sistémico", 43],
      ["Planeación y didáctica del área", 24], ["Evaluación formativa", 24],
      ["Inclusión, ruralidad y convivencia en el aula", 24], ["Prueba psicotécnica", 60]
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
      keys[q.correct]!++;
      contexts.add(q.context ?? "");
      const ctx = q.context ?? "";
      // Regla maestra DCE (20 dic 2026): contextos de 60 a 90 palabras.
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
  });
  it("lectura crítica, razonamiento cuantitativo y psicotécnica del banco se ven en la carpeta del área (y siguen en la común)", () => {
    const comps = examComponents("ingreso-docente");
    const n = (id: string) => comps.find(c => c.id === id)!.questions.filter(q => q.id.startsWith("soc-130-")).length;
    expect([n("lectura"), n("cuantitativo"), n("psicotecnica")]).toEqual([15, 15, 30]);
    expect(comps.find(c => c.id === "blandas")!.questions).toHaveLength(40);
    expect(comps.find(c => c.id === "psicotecnica")!.questions).toHaveLength(40);
    const enArea = (re: RegExp) => area.questions.filter(q => q.id.startsWith("soc-130-") && re.test(q.competency)).length;
    expect([enArea(/^Lectura crítica$/), enArea(/^Razonamiento cuantitativo$/), enArea(/^Prueba psicotécnica/)]).toEqual([15, 15, 30]);
  });
  it("aparece en el perfil de ingreso y solo 10 preguntas son gratis", () => {
    expect(examComponents("ingreso-docente").some(c => c.id === "sociales" && c.group === "areas")).toBe(true);
    const free = buildPublicBank().areaFree["ingreso-docente"]!["sociales"]!;
    expect(free).toHaveLength(10);
    expect(free.every(q => q.id.startsWith("soc-g-"))).toBe(true);
  });
});
