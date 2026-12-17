// Contenido público del banco para el navegador: prueba gratis, bloque 1 de cada área y conteos.
// Generado por scripts/generate-public-bank.ts; una prueba automática verifica que esté al día.
import data from "@/lib/public-bank.generated.json";
import type { PublicBank, OutlineComponent, OutlineBlock } from "@/lib/public-bank";
import type { SimulationProfile } from "@/lib/simulation-types";
import type { GameBankKey, ProfileProgress, LevelOutcome } from "@/lib/game-rules";
import { applyOutcomeWith } from "@/lib/game-rules";

export type { OutlineComponent, OutlineBlock };
export const publicBank = data as unknown as PublicBank;
export const outlineOf = (p: SimulationProfile): OutlineComponent[] => publicBank.outline[p] ?? [];
export const areaOutlineOf = (p: SimulationProfile): OutlineComponent[] => outlineOf(p).filter(c => c.group === "areas");
export const trialOf = (b: GameBankKey) => publicBank.trial[b]!;
export const applyOutcomePublic = (b: GameBankKey, current: ProfileProgress, outcome: LevelOutcome) => applyOutcomeWith(trialOf(b).meta, current, outcome);
