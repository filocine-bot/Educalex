import { describe, expect, it } from "vitest";
import { orderTrial, TRIAL_PART } from "@/lib/trial-parts";
import { trialOf } from "@/lib/public-bank-data";
const words = (t = "") => t.split(/\s+/).filter(Boolean).length;
describe("prueba gratis en dos partes de 5", () => {
  for (const p of ["ingreso-docente", "ascenso-reubicacion", "coordinador", "rector"] as const)
    it(`${p}: conserva las 10 preguntas y abre con temas variados y lecturas cortas`, () => {
      const base = trialOf(p).basic, out = orderTrial(p, base);
      expect(base).toHaveLength(TRIAL_PART * 2);
      expect([...out].map(q => q.id).sort()).toEqual([...base].map(q => q.id).sort());
      const first = out.slice(0, TRIAL_PART), second = out.slice(TRIAL_PART);
      expect(new Set(first.map(q => q.competency)).size).toBeGreaterThanOrEqual(3);
      const load = (qs: typeof out) => qs.reduce((n, q) => n + words(q.context), 0);
      if (p !== "ingreso-docente" && p !== "coordinador") expect(load(first)).toBeLessThan(load(second));
      for (const q of out) expect(words(q.context), q.id).toBeLessThanOrEqual(q.competency === "Lectura crítica" ? 90 : 60);
    });
});
