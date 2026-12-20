// Docente orientador (20 dic 2026): 410 preguntas según el Anexo Técnico CNSC 2026 y la Resolución MEN 003842 de 2022
// (120 existentes ampliadas y reorganizadas + 290 nuevas), con la regla maestra DCE.
import { describe, expect, it } from "vitest";
import { AREA_TESTS, blocksOf, examComponents } from "@/lib/exam-components";
import { buildPublicBank } from "@/lib/public-bank";
import { carpetasOf, outlineOf } from "@/lib/public-bank-data";

const words = (s: string) => s.trim().split(/\s+/).length;

describe("prueba por área Docente orientador (ingreso)", () => {
  const area = AREA_TESTS["ingreso-docente"].find(a => a.id === "orientador")!;
  it("tiene 410 preguntas en un solo lugar: gratis, generales, disciplinares, enseñanza y psicotécnica", () => {
    expect(area.questions).toHaveLength(410);
    expect(new Set(area.questions.map(q => q.id)).size).toBe(410);
    const b = blocksOf(area);
    expect(b[0]!.label).toBe("Bloque 1: Prueba gratis");
    expect(b[0]!.questions.every(q => q.id.startsWith("ori-g-"))).toBe(true);
    const comp = outlineOf("ingreso-docente").find(c => c.id === "orientador")!;
    const carpetas = carpetasOf(comp)!;
    expect(carpetas.map(c => [c.title, c.count])).toEqual([
      ["Lectura crítica", 40], ["Razonamiento cuantitativo", 40], ["Competencias blandas", 60],
      ["Gestión académica: proyectos de orientación psicosocial", 25], ["Gestión académica: saberes de orientación, prevención y convivencia", 25],
      ["Gestión académica: atención a estudiantes y familias", 25], ["Gestión académica: protocolos de atención integral", 25],
      ["Gestión administrativa: uso de recursos pedagógicos", 20], ["Gestión administrativa: normatividad, rutas y participación", 30],
      ["Gestión comunitaria: comunicación institucional", 25], ["Gestión comunitaria: interacción con la comunidad", 25],
      ["Prueba psicotécnica", 60]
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
    // Psicotécnica con enunciado único de la regla maestra.
    for (const q of area.questions.filter(x => x.competency.startsWith("Prueba psicotécnica")))
      expect(q.prompt).toBe("¿Cuál es la actuación MÁS pertinente en esta situación?");
  });
  it("el perfil de ingreso para Docente orientador suma 620 preguntas (160 comunes, 50 pedagógicas y 410 del área)", () => {
    const comps = examComponents("ingreso-docente");
    const n = comps.filter(c => c.group !== "areas").reduce((a, c) => a + c.questions.length, 0);
    expect(n + area.questions.length).toBe(620);
  });
  it("aparece en el perfil de ingreso y solo 10 preguntas son gratis", () => {
    expect(examComponents("ingreso-docente").some(c => c.id === "orientador" && c.group === "areas")).toBe(true);
    const free = buildPublicBank().areaFree["ingreso-docente"]!["orientador"]!;
    expect(free).toHaveLength(10);
    expect(free.every(q => q.id.startsWith("ori-g-"))).toBe(true);
  });
});
