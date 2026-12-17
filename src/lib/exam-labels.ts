// Etiquetas, tipos y reglas de bloques (sin preguntas): se pueden usar en el navegador.
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-types";

export type ComponentId = string;
export type ExamComponent = { id: ComponentId; group: "comunes" | "pedagogicas" | "areas"; title: string; what: string; questions: PracticeQuestion[]; basis?: string };
export type Block = { id: string; label: string; from: number; to: number; questions: PracticeQuestion[] };

export const GROUP_LABEL: Record<SimulationProfile, { comunes: string; propio: string; intro: string }> = {
  "ingreso-docente": { comunes: "Componentes comunes", propio: "Conocimientos disciplinares y competencias pedagógicas", intro: "Prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1): componentes comunes y conocimientos disciplinares y competencias pedagógicas del docente." },
  coordinador: { comunes: "Componentes comunes", propio: "Conocimientos disciplinares y competencias pedagógicas (funciones del cargo de coordinador)", intro: "Prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1): componentes comunes y funciones del coordinador." },
  rector: { comunes: "Componentes comunes", propio: "Conocimientos disciplinares y competencias pedagógicas (funciones del cargo de rector)", intro: "Prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1): componentes comunes y funciones del rector." },
  "ascenso-reubicacion": { comunes: "", propio: "Prueba pedagógica escrita", intro: "Evaluación para ascenso y reubicación (MEN, Decreto Ley 1278): prueba pedagógica escrita sobre tu práctica." },
};

export const AREA_GROUP_LABEL = "Pruebas por área disciplinar";

/** Bloques de 10 preguntas, de menor a mayor dificultad; un resto menor de 5 se suma al último bloque. */
export function blocksOf(c: ExamComponent): Block[] {
  const out: Block[] = [];
  for (let i = 0; i < c.questions.length; i += 10) out.push({ id: `${c.id}-${out.length + 1}`, label: `Bloque ${out.length + 1}`, from: i + 1, to: Math.min(i + 10, c.questions.length), questions: c.questions.slice(i, i + 10) });
  const last = out[out.length - 1], prev = out[out.length - 2];
  if (last && prev && last.questions.length < 5) { prev.questions.push(...last.questions); prev.to = last.to; out.pop(); }
  return out;
}
