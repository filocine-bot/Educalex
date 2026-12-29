import { describe, expect, it } from "vitest";
import { areaTrial } from "@/lib/area-trial";
import { publicBank } from "@/lib/public-bank-data";
describe("prueba gratis del área elegida", () => {
  for (const p of ["ingreso-docente", "ascenso-reubicacion"] as const) for (const a of Object.keys(publicBank.areaFree[p]!))
    it(`${p} · ${a}: 5 del área y 5 de lo demás que se evalúa`, () => {
      const qs = areaTrial(p, a)!;
      expect(qs).toHaveLength(10);
      expect(new Set(qs.map(q => q.id)).size).toBe(10);
      const own = new Set(publicBank.areaFree[p]![a]!.map(q => q.id));
      expect(qs.slice(0, 5).every(q => own.has(q.id) && !/lectura crítica|cuantitativo|psicotécnica/i.test(q.competency))).toBe(true);
      expect(qs.slice(5).every(q => /-pg-/.test(q.id))).toBe(true);
      if (p === "ascenso-reubicacion") expect(qs.some(q => /lectura crítica|cuantitativo/i.test(q.competency))).toBe(false);
      for (const q of qs.slice(0, 5)) {
        const w = q.options.map(o => o.split(/\s+/).length);
        expect(q.id, "pregunta nueva").toMatch(/-n-/); expect(q.title).toBeTruthy();
        expect(q.context!.split(/\s+/).length, q.id).toBeLessThanOrEqual(60);
        expect(Math.max(...w) / Math.min(...w), q.id).toBeLessThanOrEqual(1.1);
      }
      expect(new Set(qs.map(q => q.correct)).size).toBeGreaterThanOrEqual(3);
    });
});
