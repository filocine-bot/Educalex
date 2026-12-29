// Contenido público del banco para el navegador: prueba gratis, bloque 1 de cada área y conteos.
// Generado por scripts/generate-public-bank.ts; una prueba automática verifica que esté al día.
import data from "@/lib/public-bank.generated.json";
import type { PublicBank, OutlineComponent, OutlineBlock } from "@/lib/public-bank";
import type { SimulationProfile } from "@/lib/simulation-types";
import type { TrialBankKey, ProfileProgress, LevelOutcome } from "@/lib/game-rules";
import { applyOutcomeWith } from "@/lib/game-rules";

export type { OutlineComponent, OutlineBlock };
export const publicBank = data as unknown as PublicBank;
export const outlineOf = (p: SimulationProfile): OutlineComponent[] => publicBank.outline[p] ?? [];
export const areaOutlineOf = (p: SimulationProfile): OutlineComponent[] => outlineOf(p).filter(c => c.group === "areas");
export const trialOf = (b: TrialBankKey) => publicBank.trial[b]!;
export const applyOutcomePublic = (b: TrialBankKey, current: ProfileProgress, outcome: LevelOutcome) => applyOutcomeWith(trialOf(b).meta, current, outcome);

/** Carpetas del área elegida: primero lo propio del área y después lo que comparten todas. */
export function areaCarpetas(c: OutlineComponent): CarpetaComponent[] {
  const general = (x: CarpetaComponent) => /^(Lectura crítica|Razonamiento cuantitativo|Competencias blandas|Prueba psicotécnica)/.test(x.title) ? 1 : 0;
  return [...(carpetasOf(c) ?? [])].sort((a, b) => general(a) - general(b));
}

/** Carpetas con nombre dentro de una prueba por área (docente orientador, 19 dic 2026): agrupa los bloques «Carpeta · bloque N». */
export type CarpetaComponent = OutlineComponent & { src: string };
export function carpetasOf(c: OutlineComponent): CarpetaComponent[] | null {
  const name = (label: string) => label.replace(/^Bloque \d+: /, "").replace(/ · bloque \d+$/, "");
  if (!c.blocks.some(b => / · bloque \d+$/.test(b.label))) return null;
  const out: CarpetaComponent[] = [];
  for (const b of c.blocks) {
    const n = name(b.label);
    if (n === "Prueba gratis") continue; // la prueba gratis va abierta en la pestaña «Pruebas por área»
    let hit = out.find(x => x.title === n);
    if (!hit) { hit = { ...c, id: `${c.id}--${out.length + 1}`, title: n, what: "", count: 0, blocks: [], src: c.id }; out.push(hit); }
    hit.blocks.push(b); hit.count += b.count;
  }
  return out;
}
