import { describe, expect, it } from "vitest";
import { orderTrial, TRIAL_PART } from "@/lib/trial-parts";
import { publicBank, trialOf } from "@/lib/public-bank-data";
const words = (t = "") => t.split(/\s+/).filter(Boolean).length;
describe("prueba gratis en dos partes de 5", () => {
  for (const p of ["ingreso-docente", "ascenso-reubicacion", "coordinador", "rector", "director-rural"] as const)
    it(`${p}: conserva las 10 preguntas y abre con temas variados y lecturas cortas`, () => {
      const base = trialOf(p).basic, out = orderTrial(p, base);
      expect(base).toHaveLength(TRIAL_PART * 2);
      expect([...out].map(q => q.id).sort()).toEqual([...base].map(q => q.id).sort());
      const first = out.slice(0, TRIAL_PART);
      expect(new Set(first.map(q => q.competency)).size).toBeGreaterThanOrEqual(3);
      for (const q of out) expect(words(q.context), q.id).toBeLessThanOrEqual(q.competency === "Lectura crítica" ? 90 : 60);
    });
  it("Director rural: 10 preguntas propias, cortas y sin repetir las de la carpeta pagada", () => {
    const free = publicBank.areaFree["rector"]!["director-rural"]!;
    expect(free.map(q => q.id)).toEqual(Array.from({ length: 10 }, (_, i) => `dr-pg-${i + 1}`));
    for (const q of free) { expect(q.options).toHaveLength(4); expect(words(q.context), q.id).toBeLessThanOrEqual(q.competency === "Lectura crítica" ? 90 : 60); }
  });
});
