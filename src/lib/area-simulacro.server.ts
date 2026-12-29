// Simulacro con tiempo por área (Enadis, 21 dic 2026): 40 preguntas tomadas del banco de 410 del área, en la misma
// proporción que el banco. Competencias generales 20 (lectura crítica 4, razonamiento 4, blandas 6, psicotécnica 6) y
// saberes específicos 20, repartidos entre las carpetas disciplinares y pedagógicas del área. Selección fija y
// espaciada en cada carpeta, para que el resultado se pueda volver a calificar con la misma versión.
import { AREA_TESTS } from "@/lib/exam-components";
import { bankForVersion } from "@/lib/simulation-bank";
import type { PracticeBank, PracticeQuestion, SimulationProfile } from "@/lib/simulation-types";

export const SIMULACRO_GENERALES: [string, number][] = [["Lectura crítica", 4], ["Razonamiento cuantitativo", 4], ["Competencias blandas", 6], ["Prueba psicotécnica", 6]];
export const SIMULACRO_ESPECIFICOS = 20;
const AREA_PREFIX = "area:"; // orden anterior: se conserva para revisar entregas ya guardadas
const AREA_PREFIX_2 = "area2:"; // desde el 29 dic 2026: primero los saberes del área y después lo general

type Carpeta = { title: string; qs: PracticeQuestion[] };
function carpetas(profile: SimulationProfile, areaId: string): { title: string; list: Carpeta[] } | null {
  const a = (AREA_TESTS[profile] ?? []).find(x => x.id === areaId);
  if (!a || !a.blockSizes || !a.blockNames) return null;
  const list: Carpeta[] = []; let i = 0;
  a.blockSizes.forEach((n, k) => {
    const title = (a.blockNames![k] ?? "").replace(/ · bloque \d+$/, "");
    const qs = a.questions.slice(i, i + n); i += n;
    if (/Prueba gratis$/.test(title)) return;
    const last = list[list.length - 1];
    if (last && last.title === title) last.qs.push(...qs); else list.push({ title, qs: [...qs] });
  });
  return { title: a.title, list };
}
const spaced = (qs: PracticeQuestion[], n: number) => Array.from({ length: Math.min(n, qs.length) }, (_, k) => qs[Math.floor((k + 0.5) * qs.length / n)]!);
/** Grupo general de una carpeta, por su título o por la competencia de sus preguntas (Director rural divide blandas y psicotécnica en varias carpetas). */
const generalOf = (x: Carpeta) => SIMULACRO_GENERALES.find(([g]) => x.title.startsWith(g) || (x.qs[0]?.competency ?? "").startsWith(g));
/** Reparte n proporcionalmente a los tamaños (resto mayor). */
function distribute(n: number, sizes: number[]): number[] {
  const tot = sizes.reduce((a, b) => a + b, 0); const raw = sizes.map(z => n * z / tot);
  const base = raw.map(Math.floor); let left = n - base.reduce((a, b) => a + b, 0);
  raw.map((r, k) => [r - Math.floor(r), k] as const).sort((x, y) => y[0] - x[0]).forEach(([, k]) => { if (left > 0) { base[k]!++; left--; } });
  return base;
}

/** Cuántas preguntas aporta cada carpeta al simulacro (resto mayor para los saberes específicos). */
export function simulacroPlan(profile: SimulationProfile, areaId: string): { title: string; count: number; general: boolean }[] | null {
  const c = carpetas(profile, areaId); if (!c) return null;
  const counts = new Map<Carpeta, number>();
  const spec = c.list.filter(x => !generalOf(x));
  distribute(SIMULACRO_ESPECIFICOS, spec.map(x => x.qs.length)).forEach((n, k) => counts.set(spec[k]!, n));
  for (const [g, n] of SIMULACRO_GENERALES) {
    const grp = c.list.filter(x => generalOf(x)?.[0] === g);
    if (grp.length) distribute(n, grp.map(x => x.qs.length)).forEach((m, k) => counts.set(grp[k]!, m));
  }
  return c.list.map(x => ({ title: x.title, count: counts.get(x) ?? 0, general: !!generalOf(x) }));
}

export function areaTimedBank(profile: SimulationProfile, areaId: string, areaFirst = true): PracticeBank | null {
  const c = carpetas(profile, areaId); const plan = simulacroPlan(profile, areaId);
  if (!c || !plan) return null;
  const parts = c.list.map((x, k) => ({ general: plan[k]!.general, qs: spaced(x.qs, plan[k]!.count) }));
  const ordered = areaFirst ? [...parts.filter(x => !x.general), ...parts.filter(x => x.general)] : parts;
  const questions = ordered.flatMap(x => x.qs);
  return { title: `Simulacro con tiempo · ${c.title}`, questions };
}
export const areaVersion = (areaId: string) => AREA_PREFIX_2 + areaId;
/** Banco con que se respondió: simulacro por área («area:<id>») o el de siempre. */
export function timedBankForVersion(profile: SimulationProfile, version: string | undefined): PracticeBank {
  if (version?.startsWith(AREA_PREFIX_2)) { const b = areaTimedBank(profile, version.slice(AREA_PREFIX_2.length)); if (b) return b; }
  if (version?.startsWith(AREA_PREFIX)) { const b = areaTimedBank(profile, version.slice(AREA_PREFIX.length), false); if (b) return b; }
  return bankForVersion(profile, version);
}
