import { ASCENSO_PRACTICA_ORDEN } from "@/lib/bank-v3/ascenso-practica-2026";
import { describe, expect, it } from "vitest";
import { examComponents, blocksOf, ASCENSO_AREAS_PROPIAS } from "@/lib/exam-components";
import { ascensoNuevas2026 } from "@/lib/bank-v3/ascenso-nuevas-2026";

describe("ascenso y reubicación: preguntas del 27 nov. 2026", () => {
  const comps = examComponents("ascenso-reubicacion");
  it("la prueba pedagógica tiene 100 preguntas en 4 bloques de 25 con la distribución por criterio y zona", () => {
    const c = comps.find(x => x.id === "practica")!;
    expect(c.questions).toHaveLength(100);
    expect(blocksOf(c)).toHaveLength(4);
    expect(comps.slice(0, 2).map(x => x.id)).toEqual(["practica", "carrera"]);
    for (const b of [1, 2, 3, 4]) {
      const ord = ASCENSO_PRACTICA_ORDEN.filter(o => o.bloque === b);
      const qs = ord.map(o => c.questions.find(q => q.id === o.id)!);
      expect(ord.map(o => o.criterio).sort().join("")).toBe("1111122222233333333444444");
      expect(ord.filter(o => o.zona === "U")).toHaveLength(13);
      for (const k of [0, 1, 2, 3]) expect(qs.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(6);
      for (const q of qs) {
        const w = (t: string) => t.trim().split(/\s+/).length, ow = q.options.map(w);
        expect(w(q.context!), q.id).toBeLessThanOrEqual(60);
        expect(w(q.prompt), q.id).toBeLessThanOrEqual(25);
        expect(Math.min(...ow), q.id).toBeGreaterThanOrEqual(8);
        expect(Math.max(...ow), q.id).toBeLessThanOrEqual(18);
        expect(Math.max(...ow) / Math.min(...ow), q.id).toBeLessThanOrEqual(1.1);
      }
    }
    const lv = c.questions.map(q => q.level);
    expect([2, 3, 4].map(l => lv.filter(x => x === l).length)).toEqual([20, 50, 30]);
  });
  it("ids únicos en todo el perfil", () => {
    const ids = comps.flatMap(c => c.questions.map(q => q.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("cumplen la regla de longitud y no citan letras de opciones", () => {
    for (const q of ascensoNuevas2026) {
      const key = q.options[q.correct]!, others = q.options.filter((_, i) => i !== q.correct);
      expect(Math.min(...others.map(o => o.length))).toBeGreaterThanOrEqual(0.75 * key.length);
      expect(key.length).toBeLessThanOrEqual(1.15 * Math.max(...others.map(o => o.length)));
      expect(q.explanation).not.toMatch(/\b(opción|literal) [ABCD]\b/);
    }
  });
});

describe("ascenso y reubicación: áreas trasladadas de ingreso (21 dic 2026)", () => {
  it("tiene las 15 áreas de ingreso, cada una con sus 410 preguntas y, al final, las propias de ascenso", () => {
    const asc = examComponents("ascenso-reubicacion").filter(c => c.group === "areas");
    const ing = examComponents("ingreso-docente").filter(c => c.group === "areas");
    expect(asc.map(a => a.id)).toEqual(ing.map(a => a.id));
    for (const a of asc) {
      const i = ing.find(x => x.id === a.id)!, own = ASCENSO_AREAS_PROPIAS.find(x => x.id === a.id);
      expect(a.questions.slice(0, i.questions.length).map(q => q.id)).toEqual(i.questions.map(q => q.id));
      expect(a.questions.length).toBe(i.questions.length + (own?.questions.length ?? 0));
    }
  });
});

describe.each(["matematicas", "lengua", "naturales", "ingles", "sociales"])("ascenso y reubicación: casos de %s", id => {
  const area = ASCENSO_AREAS_PROPIAS.find(c => c.id === id)!;
  it("20 casos en 2 bloques, 5 claves por letra y regla de longitud", () => {
    expect(area.questions).toHaveLength(20);
    expect(blocksOf(area).map(b => b.questions.length)).toEqual([10, 10]);
    for (const k of [0, 1, 2, 3]) expect(area.questions.filter(q => q.correct === k)).toHaveLength(5);
    for (const q of area.questions) {
      const key = q.options[q.correct]!, others = q.options.filter((_, i) => i !== q.correct);
      expect(Math.min(...others.map(o => o.length)) / key.length, q.id).toBeGreaterThanOrEqual(0.75);
      expect(key.length / Math.max(...others.map(o => o.length)), q.id).toBeLessThanOrEqual(1.15);
    }
  });
  it("el bloque 1 son los casos 1 a 10", () => {
    expect(blocksOf(area)[0]!.questions.map(q => q.id).sort()).toEqual(Array.from({ length: 10 }, (_, i) => `${area.questions[0]!.id.split("-").slice(0, 2).join("-")}-${i + 1}`).sort());
  });
});

describe("rector: banco nuevo del concurso (bloques aprobados)", () => {
  it("cada pregunta nueva aparece una sola vez en los componentes de Rector", async () => {
    const { rectorBanco2026 } = await import("@/lib/bank-v3/rector-banco-2026");
    const { RECTOR_LC_RETIRADAS, RECTOR_RC_RETIRADAS } = await import("@/lib/bank-v3/rector-generales-2026");
    const retiradas = [...RECTOR_LC_RETIRADAS, ...RECTOR_RC_RETIRADAS];
    const ids = examComponents("rector").flatMap(c => c.questions.map(q => q.id));
    // Las preguntas básicas retiradas de los bloques de 25 se eliminaron de la página (Enadis, 18 dic 2026).
    // Desde el 18 dic 2026 la «práctica adicional» se eliminó: cada pregunta del banco aparece a lo sumo una vez.
    for (const q of rectorBanco2026) expect(ids.filter(id => id === q.id).length, q.id).toBeLessThanOrEqual(retiradas.includes(q.id) ? 0 : 1);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("bloques completos", () => {
  it.each(["ingreso-docente", "ascenso-reubicacion", "rector", "coordinador"] as const)("ningún bloque de %s tiene menos de 10 preguntas", profile => {
    for (const c of examComponents(profile)) for (const b of blocksOf(c)) expect(b.questions.length, `${c.title} ${b.label}`).toBeGreaterThanOrEqual(10);
  });
});
