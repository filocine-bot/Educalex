// Simulacro con tiempo por área (Enadis, 21 dic 2026): 40 preguntas tomadas del banco de 410 del área, en la misma
// proporción que el banco. Competencias generales 20 (lectura crítica 4, razonamiento 4, blandas 6, psicotécnica 6) y
// saberes específicos 20, repartidos entre las carpetas disciplinares y pedagógicas del área. Selección fija y
// espaciada en cada carpeta, para que el resultado se pueda volver a calificar con la misma versión.
import { AREA_TESTS } from "@/lib/exam-components";
import { bankForVersion } from "@/lib/simulation-bank";
import type { PracticeBank, PracticeQuestion, SimulationProfile } from "@/lib/simulation-types";

export const SIMULACRO_GENERALES: [string, number][] = [["Lectura crítica", 4], ["Razonamiento cuantitativo", 4], ["Competencias blandas", 6], ["Prueba psicotécnica", 6]];
export const SIMULACRO_ESPECIFICOS = 20;
const AREA_PREFIX = "area:";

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
const isGeneral = (t: string) => SIMULACRO_GENERALES.some(([g]) => t.startsWith(g));

/** Cuántas preguntas aporta cada carpeta al simulacro (resto mayor para los saberes específicos). */
export function simulacroPlan(profile: SimulationProfile, areaId: string): { title: string; count: number; general: boolean }[] | null {
  const c = carpetas(profile, areaId); if (!c) return null;
  const spec = c.list.filter(x => !isGeneral(x.title));
  const tot = spec.reduce((t, x) => t + x.qs.length, 0);
  const raw = spec.map(x => SIMULACRO_ESPECIFICOS * x.qs.length / tot);
  const base = raw.map(Math.floor); let left = SIMULACRO_ESPECIFICOS - base.reduce((a, b) => a + b, 0);
  raw.map((r, k) => [r - Math.floor(r), k] as const).sort((x, y) => y[0] - x[0]).forEach(([, k]) => { if (left > 0) { base[k]!++; left--; } });
  return c.list.map(x => {
    const g = SIMULACRO_GENERALES.find(([t]) => x.title.startsWith(t));
    return { title: x.title, count: g ? g[1] : base[spec.indexOf(x)]!, general: !!g };
  });
}

export function areaTimedBank(profile: SimulationProfile, areaId: string): PracticeBank | null {
  const c = carpetas(profile, areaId); const plan = simulacroPlan(profile, areaId);
  if (!c || !plan) return null;
  const questions = c.list.flatMap((x, k) => spaced(x.qs, plan[k]!.count));
  return { title: `Simulacro con tiempo · ${c.title}`, questions };
}
export const areaVersion = (areaId: string) => AREA_PREFIX + areaId;
/** Banco con que se respondió: simulacro por área («area:<id>») o el de siempre. */
export function timedBankForVersion(profile: SimulationProfile, version: string | undefined): PracticeBank {
  if (version?.startsWith(AREA_PREFIX)) { const b = areaTimedBank(profile, version.slice(AREA_PREFIX.length)); if (b) return b; }
  return bankForVersion(profile, version);
}
