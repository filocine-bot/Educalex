// Modo juego de los simulacros: niveles, puntos, rachas e insignias.
// SOLO SERVIDOR Y PRUEBAS: aquí están todas las preguntas. El navegador usa game-rules.ts.
import { simulationBank, type PracticeQuestion, type SimulationProfile } from "@/lib/simulation-bank";
import { nucleoComunV3 } from "@/lib/bank-v3/nucleo-comun";
import { ingresoDocenteAmpliacion } from "@/lib/bank-v3/ampliacion-ingreso-docente";
import { coordinadorAmpliacion } from "@/lib/bank-v3/ampliacion-coordinador";
import { rectorAmpliacion } from "@/lib/bank-v3/ampliacion-rector";
import { ascensoReubicacionAmpliacion } from "@/lib/bank-v3/ampliacion-ascenso-reubicacion";

import { applyOutcomeWith, bankMetaOf, buildLevels, type GameBankKey, type GameLevel, type LevelOutcome, type ProfileProgress } from "@/lib/game-rules";
export * from "@/lib/game-rules";
const byLevel = (qs: PracticeQuestion[]) => [...qs].sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
const NUCLEO = byLevel(nucleoComunV3);
/**
 * Preguntas adicionales del modo juego por perfil (100 en total: niveles de 10 · 40 · 50).
 * No entran al simulacro completo con tiempo, que conserva sus 40 preguntas originales.
 */
const AMPLIACION: Partial<Record<SimulationProfile, PracticeQuestion[]>> = { "ingreso-docente": ingresoDocenteAmpliacion, coordinador: coordinadorAmpliacion, rector: rectorAmpliacion, "ascenso-reubicacion": ascensoReubicacionAmpliacion };
const GAME_BANK = new Map<GameBankKey, PracticeQuestion[]>();

export function questionsFor(bank: GameBankKey): PracticeQuestion[] {
  if (bank === "nucleo-comun") return NUCLEO;
  let qs = GAME_BANK.get(bank);
  if (!qs) { qs = byLevel([...simulationBank[bank].questions, ...(AMPLIACION[bank] ?? [])]); GAME_BANK.set(bank, qs); }
  return qs;
}

export function levelsFor(profile: GameBankKey): GameLevel[] {
  return buildLevels(questionsFor(profile));
}

/** Aplica el resultado de un nivel al progreso y devuelve el nuevo progreso y las insignias ganadas. */
export function applyOutcome(profile: GameBankKey, current: ProfileProgress, outcome: LevelOutcome): { progress: ProfileProgress; newBadges: string[] } {
  return applyOutcomeWith(bankMetaOf(questionsFor(profile)), current, outcome);
}
