// Rector · banco de 350 preguntas (Enadis, 19 dic 2026), Anexo Técnico 2026: LC 15, RC 15, blandas 80 (4 carpetas de 20), cuatro gestiones de 25 y psicotécnica 140 (7 carpetas de 20).
import { describe, expect, it } from "vitest";
import { blocksOf, examComponents } from "@/lib/exam-components";
import { bankForVersion, timedBank } from "@/lib/simulation-bank";
import { RECTOR_COMPORTAMENTALES, RECTOR_DISTRIBUCION } from "@/components/profile-structure";

const words = (s: string) => s.trim().split(/\s+/).length;
const comps = examComponents("rector");
const CARPETAS = ["generales", "blandas", "cargo"];
const aptComps = comps.filter(c => CARPETAS.includes(c.id));
const apt = { questions: aptComps.flatMap(c => c.questions) };
const com = comps.find(c => c.id === "comportamentales")!;

describe("rector: estructura de 350 preguntas", () => {
  it("tres carpetas de aptitudes (generales 30, blandas 80, cargo 100) y psicotécnica 140 (14 bloques)", () => {
    expect(comps.filter(c => c.group !== "areas").map(c => c.id)).toEqual([...CARPETAS, "comportamentales"]);
    const SZ: Record<string, number[]> = { generales: [15, 15], blandas: Array(8).fill(10), cargo: [13, 12, 13, 12, 13, 12, 13, 12] };
    for (const c of aptComps) {
      expect(blocksOf(c).map(b => b.questions.length), c.id).toEqual(SZ[c.id]);
      expect(new Set(c.questions.map(q => q.competency)).size, c.id).toBe({ generales: 2, blandas: 4, cargo: 4 }[c.id]);
      for (const b of blocksOf(c)) expect(new Set(b.questions.map(q => q.competency)).size, b.id).toBe(1);
      expect(c.group).toBe("comunes");
    }
    expect(com.group).toBe("pedagogicas");
    expect(blocksOf(com).map(b => b.questions.length)).toEqual(Array(14).fill(10));
    expect(new Set(com.questions.map(q => q.competency)).size).toBe(7);
    for (const c of [comps.find(x => x.id === "blandas")!, com]) {
      const per: Record<string, number> = {}; for (const q of c.questions) per[q.competency] = (per[q.competency] ?? 0) + 1;
      expect(Object.values(per).every(n => n === 20), c.id).toBe(true);
      for (const b of blocksOf(c)) expect(new Set(b.questions.map(q => q.competency)).size, b.id).toBe(1);
    }
    const ids = [...apt.questions, ...com.questions].map(q => q.id);
    expect(new Set(ids).size).toBe(350);
  });
  it("cada bloque: cada clave de 1 a 4 veces, solo avanzado y experto, ordenadas por nivel", () => {
    for (const c of [...aptComps, com]) for (const b of blocksOf(c)) {
      for (const k of [0, 1, 2, 3]) { const n = b.questions.filter(q => q.correct === k).length; expect(n, b.id).toBeGreaterThanOrEqual(1); expect(n, b.id).toBeLessThanOrEqual(4); }
      expect([1, 2].map(l => b.questions.filter(q => q.level === l).length), b.id).toEqual([0, 0]);
      const lv = b.questions.map(q => q.level ?? 0);
      expect(lv, b.id).toEqual([...lv].sort((x, y) => x - y));
    }
  });
  it("cumple la regla de extensión y no nombra municipios", () => {
    let longest = 0;
    for (const q of [...apt.questions, ...com.questions]) {
      const ctx = q.context ?? "";
      expect(words(ctx), q.id).toBeLessThanOrEqual(ctx.includes("«") ? 90 : 60);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      const w = q.options.map(words), L: number[] = q.options.map(o => o.length), k = q.correct, Lk = L[k] ?? 0;
      const others = L.filter((_, i) => i !== k);
      expect(Math.min(...w), q.id).toBeGreaterThanOrEqual(8);
      expect(Math.max(...w), q.id).toBeLessThanOrEqual(18);
      expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
      expect(Math.min(...others) / Lk, q.id).toBeGreaterThanOrEqual(0.75);
      expect(Lk / Math.max(...others), q.id).toBeLessThanOrEqual(1.15);
      if (Lk > Math.max(...others)) longest++;
      expect(ctx, q.id).not.toMatch(/Montería|Sincelejo|Cereté|Lorica|Sahagún|Corozal|Tierralta|Magangué|Neiva|Tunja|Sogamoso|Pamplona|Soledad|Bucaramanga|Cartagena|Ibagué/);
    }
    expect(longest / 350).toBeLessThan(0.4);
  });
});

describe("rector: la pestaña «Estructura de la prueba» muestra los conteos reales", () => {
  it("cada componente coincide con el banco publicado", () => {
    const qs = apt.questions;
    const real: Record<string, number> = {};
    for (const q of qs) { const k = q.competency.replace(/^Conocimientos del cargo: g/, "G").replace(/^Competencias blandas · .*/, "Competencias blandas"); real[k] = (real[k] ?? 0) + 1; }
    expect(Object.fromEntries(RECTOR_DISTRIBUCION.map(r => [r.componente, r.preguntas]))).toEqual(real);
    expect(examComponents("rector").find(c => c.id === "comportamentales")!.questions).toHaveLength(RECTOR_COMPORTAMENTALES);
  });
});

describe("rector: simulacro con tiempo (19 dic 2026)", () => {
  it("40 preguntas del banco: 3 de LC, 2 de RC, 4 de blandas, 6 por gestión y 7 de psicotécnica", () => {
    const t = timedBank("rector").questions;
    expect(t).toHaveLength(40);
    expect(new Set(t.map(q => q.id)).size).toBe(40);
    const c: Record<string, number> = {}; for (const q of t) { const k = q.competency.replace(/^Competencias blandas · .*/, "blandas").replace(/^Prueba psicotécnica · .*/, "psico"); c[k] = (c[k] ?? 0) + 1; }
    expect(Object.values(c).sort()).toEqual([3, 2, 4, 6, 6, 6, 6, 7].sort());
    for (const k of [0, 1, 2, 3]) expect(t.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(8);
    expect(t.every(q => /^rec-(100|180|bl|ps)-/.test(q.id))).toBe(true);
    expect(bankForVersion("rector", "practice-v3").questions.map(q => q.id)).toEqual(t.map(q => q.id));
  });
});
