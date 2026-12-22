// Rector y coordinador · bancos de 400 preguntas (Enadis, 19 dic 2026), Anexo Técnico CNSC 2026:
// componentes generales 40 (LC 20 + RC 20), competencias blandas 100 (4 carpetas de 25), conocimientos del cargo 120
// (4 gestiones de 30) y prueba psicotécnica 140 (7 carpetas de 20).
import { describe, expect, it } from "vitest";
import { blocksOf, examComponents } from "@/lib/exam-components";
import { bankForVersion, timedBank } from "@/lib/simulation-bank";
import { COORD_COMPORTAMENTALES, COORD_DISTRIBUCION, RECTOR_COMPORTAMENTALES, RECTOR_DISTRIBUCION } from "@/components/profile-structure";

const words = (s: string) => s.trim().split(/\s+/).length;
const SZ: Record<string, number[]> = { generales: [10, 10, 10, 10], blandas: [13, 12, 13, 12, 13, 12, 13, 12], cargo: Array(12).fill(10), comportamentales: Array(14).fill(10) };
const PER: Record<string, number> = { generales: 20, blandas: 25, cargo: 30, comportamentales: 20 };

describe.each([
  ["rector", RECTOR_DISTRIBUCION, RECTOR_COMPORTAMENTALES, /^rec-/],
  ["coordinador", COORD_DISTRIBUCION, COORD_COMPORTAMENTALES, /^coo-/],
] as const)("%s: banco de 400 preguntas", (profile, DIST, COMPORT, idRe) => {
  const comps = examComponents(profile);
  const own = comps.filter(c => c.group !== "areas" && c.id !== "director-rural");
  const all = own.flatMap(c => c.questions);
  it("cuatro componentes con sus carpetas y bloques", () => {
    expect(own.map(c => c.id)).toEqual(["generales", "blandas", "cargo", "comportamentales"]);
    expect(new Set(all.map(q => q.id)).size).toBe(400);
    for (const c of own) {
      expect(blocksOf(c).map(b => b.questions.length), c.id).toEqual(SZ[c.id]);
      const per: Record<string, number> = {}; for (const q of c.questions) per[q.competency] = (per[q.competency] ?? 0) + 1;
      expect(Object.values(per).every(n => n === PER[c.id]), c.id).toBe(true);
      for (const b of blocksOf(c)) expect(new Set(b.questions.map(q => q.competency)).size, b.id).toBe(1);
    }
    expect(own.find(c => c.id === "comportamentales")!.group).toBe("pedagogicas");
  });
  it("cada bloque: cada clave de 1 a 4 veces, sin niveles básicos y ordenado por nivel", () => {
    for (const c of own) for (const b of blocksOf(c)) {
      for (const k of [0, 1, 2, 3]) { const n = b.questions.filter(q => q.correct === k).length; expect(n, b.id).toBeGreaterThanOrEqual(1); expect(n, b.id).toBeLessThanOrEqual(4); }
      expect([1, 2].map(l => b.questions.filter(q => q.level === l).length), b.id).toEqual([0, 0]);
      const lv = b.questions.map(q => q.level ?? 0);
      expect(lv, b.id).toEqual([...lv].sort((x, y) => x - y));
    }
  });
  it("cumple la regla de extensión y no nombra municipios", () => {
    let longest = 0;
    for (const q of all) {
      const ctx = q.context ?? "";
      expect(words(ctx), q.id).toBeLessThanOrEqual(ctx.includes("«") ? 90 : 60);
      expect(words(q.prompt), q.id).toBeLessThanOrEqual(25);
      expect(q.prompt.endsWith("?"), q.id).toBe(true);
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
    expect(longest / all.length).toBeLessThan(0.4);
  });
  it("la pestaña «Estructura de la prueba» muestra los conteos reales", () => {
    const real: Record<string, number> = {};
    for (const q of own.filter(c => c.group === "comunes").flatMap(c => c.questions)) {
      const k = q.competency.replace(/^Conocimientos del cargo: g/, "G").replace(/^Competencias blandas · .*/, "Competencias blandas");
      real[k] = (real[k] ?? 0) + 1;
    }
    expect(Object.fromEntries(DIST.map(r => [r.componente, r.preguntas]))).toEqual(real);
    expect(own.find(c => c.id === "comportamentales")!.questions).toHaveLength(COMPORT);
  });
  it("simulacro con tiempo: 40 preguntas de todas las carpetas", () => {
    const t = timedBank(profile).questions;
    expect(t).toHaveLength(40);
    expect(new Set(t.map(q => q.id)).size).toBe(40);
    const c: Record<string, number> = {};
    for (const q of t) { const k = q.competency.replace(/^Competencias blandas · .*/, "blandas").replace(/^Prueba psicotécnica · .*/, "psico"); c[k] = (c[k] ?? 0) + 1; }
    expect(Object.values(c).sort()).toEqual([3, 2, 4, 6, 6, 6, 6, 7].sort());
    for (const k of [0, 1, 2, 3]) expect(t.filter(q => q.correct === k).length).toBeGreaterThanOrEqual(8);
    expect(t.every(q => idRe.test(q.id))).toBe(true);
    expect(bankForVersion(profile, "practice-v3").questions.map(q => q.id)).toEqual(t.map(q => q.id));
  });
});
