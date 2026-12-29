// SOLO SERVIDOR, PRUEBAS Y SCRIPT DE GENERACIÓN.
// Arma la parte PÚBLICA del banco: preguntas gratis (prueba de 10 y bloque 1 de cada área) y conteos.
// Las preguntas pagadas no entran aquí: se piden al servidor con paid-questions.functions.ts.
import { bankMetaOf, levelsFor, questionsFor, type GameBankKey, type BankMeta } from "@/lib/game-engine";
import { AREA_TESTS, blocksOf, examComponents } from "@/lib/exam-components";
import { AREA_TRIAL_NEW } from "@/lib/bank-v3/areas-prueba-gratis-2026";
import { AREA_FREE_MAX } from "@/lib/exam-labels";
import { ingresoPruebaGratis } from "@/lib/bank-v3/ingreso-prueba-gratis-2026";
import { coordinadorPruebaGratis } from "@/lib/bank-v3/coordinador-prueba-gratis-2026";
import { rectorPruebaGratis } from "@/lib/bank-v3/rector-prueba-gratis-2026";
import { directorRuralPruebaGratis } from "@/lib/bank-v3/director-rural-prueba-gratis-2026";
import { ascensoPruebaGratis } from "@/lib/bank-v3/ascenso-prueba-gratis-2026";
import { timedBank, type PracticeQuestion, type SimulationProfile } from "@/lib/simulation-bank";

export const PUBLIC_PROFILES: SimulationProfile[] = ["ingreso-docente", "ascenso-reubicacion", "coordinador", "rector"];
/** Preguntas propias de la prueba gratis; si un perfil no está aquí, usa su nivel Básico. */
const TRIAL_OWN: Partial<Record<GameBankKey, PracticeQuestion[]>> = { "ingreso-docente": ingresoPruebaGratis, coordinador: coordinadorPruebaGratis, rector: rectorPruebaGratis, "ascenso-reubicacion": ascensoPruebaGratis };
/** Lo mismo para una carpeta de cargo o área. */
const AREA_OWN: Record<string, PracticeQuestion[]> = { "director-rural": directorRuralPruebaGratis };
const BANKS: GameBankKey[] = [...PUBLIC_PROFILES, "nucleo-comun"];

export type OutlineBlock = { id: string; label: string; from: number; to: number; count: number; parts?: [string, number][] };
export type OutlineComponent = { id: string; group: "comunes" | "pedagogicas" | "areas"; title: string; what: string; basis?: string; count: number; blocks: OutlineBlock[] };
export type PublicBank = {
  trial: Record<string, { levels: { number: number; name: string; premium: boolean; count: number }[]; basic: PracticeQuestion[]; meta: BankMeta }>;
  outline: Record<string, OutlineComponent[]>;
  areaFree: Record<string, Record<string, PracticeQuestion[]>>;
  timed: Record<string, { title: string; count: number }>;
  competencyCounts: Record<string, [string, number][]>;
};

/** Competencias que contiene un bloque, con su número de preguntas (estructura de la prueba, 21 dic 2026). */
function partsOf(qs: { competency: string }[]): { parts?: [string, number][] } {
  const acc = new Map<string, number>();
  for (const q of qs) acc.set(q.competency, (acc.get(q.competency) ?? 0) + 1);
  return acc.size > 0 ? { parts: [...acc.entries()] } : {};
}

export function buildPublicBank(): PublicBank {
  const out: PublicBank = { trial: {}, outline: {}, areaFree: {}, timed: {}, competencyCounts: {} };
  for (const b of BANKS) {
    const levels = levelsFor(b);
    out.trial[b] = { levels: levels.map(l => ({ number: l.number, name: l.name, premium: l.premium, count: l.questions.length })), basic: TRIAL_OWN[b] ?? levels.find(l => l.number === 1)?.questions ?? [], meta: bankMetaOf(questionsFor(b)) };
  }
  out.trial["director-rural"] = { levels: [{ number: 1, name: "Básico", premium: false, count: directorRuralPruebaGratis.length }], basic: directorRuralPruebaGratis, meta: bankMetaOf(directorRuralPruebaGratis) };
  for (const p of PUBLIC_PROFILES) {
    out.outline[p] = examComponents(p).map(c => ({ id: c.id, group: c.group, title: c.title, what: c.what, ...(c.basis ? { basis: c.basis } : {}), count: c.questions.length, blocks: blocksOf(c).map(bl => ({ id: bl.id, label: bl.label, from: bl.from, to: bl.to, count: bl.questions.length, ...partsOf(bl.questions) })) }));
    out.areaFree[p] = Object.fromEntries(AREA_TESTS[p].map(a => [a.id, (AREA_OWN[a.id] ?? a.free ?? blocksOf(a)[0]?.questions ?? []).slice(0, AREA_FREE_MAX).map(q => AREA_TRIAL_NEW[a.id]?.[q.id] ?? q)]));
    out.timed[p] = { title: timedBank(p).title, count: timedBank(p).questions.length };
    out.competencyCounts[p] = Object.entries(timedBank(p).questions.reduce<Record<string, number>>((acc, q) => ({ ...acc, [q.competency]: (acc[q.competency] ?? 0) + 1 }), {}));
  }
  return out;
}
