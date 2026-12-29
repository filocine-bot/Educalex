import { publicBank } from "@/lib/public-bank-data";
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-types";
import { TRIAL_PART } from "@/lib/trial-parts";

/**
 * Prueba gratis del área elegida (pedido por Enadis, 29 dic 2026): parte 1, cinco preguntas del área;
 * parte 2, cinco de lo demás que evalúa ese proceso. En ascenso no van lectura crítica ni razonamiento
 * cuantitativo, porque su prueba es pedagógica.
 */
const GENERAL = /lectura crítica|razonamiento cuantitativo|blandas|psicotécnica/i;
const PEDAGOGICAL = /planeación|evaluación|inclusión|didáctica|pedagógicas|de la práctica/i;
const PART2: Partial<Record<SimulationProfile, string[]>> = {
  "ingreso-docente": ["ing-pg-4", "ing-pg-2", "ing-pg-3", "ing-pg-1", "ing-pg-5"],
  "ascenso-reubicacion": ["asc-pg-1", "asc-pg-2", "asc-pg-4", "asc-pg-5", "asc-pg-6"],
};

export function areaTrial(profile: SimulationProfile, area: string): PracticeQuestion[] | null {
  const free = publicBank.areaFree[profile]?.[area] ?? [];
  const ids = PART2[profile];
  if (!ids || free.length === 0) return null;
  // Primero los saberes propios del área; después, enseñar, evaluar e incluir en esa área.
  const special = free.filter(q => !GENERAL.test(q.competency));
  const own = [...special.filter(q => !PEDAGOGICAL.test(q.competency)), ...special.filter(q => PEDAGOGICAL.test(q.competency))];
  const rest = free.filter(q => /blandas/i.test(q.competency)); // orientador: sus blandas son del cargo
  const first = [...own, ...rest].slice(0, TRIAL_PART).map(q => ({ ...q, competency: q.competency.replace(/^Prueba gratis · /, "") }));
  const basic = publicBank.trial[profile]!.basic;
  const second = ids.map(id => basic.find(q => q.id === id)).filter((q): q is PracticeQuestion => !!q);
  return first.length === TRIAL_PART && second.length === TRIAL_PART ? [...first, ...second] : null;
}
