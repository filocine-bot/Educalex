import type { PracticeQuestion } from "@/lib/simulation-types";

/** La prueba gratis se presenta en dos partes de 5 (decisión de Enadis, 28 dic 2026). Las 10 preguntas son las mismas. */
export const TRIAL_PART = 5;

/** Orden de presentación: primero las de lectura más corta y con temas variados; las lecturas largas van en la parte 2. */
const ORDER: Record<string, string[]> = {
  "ingreso-docente": ["ing-31", "ing-27", "ing-23", "ing-37", "ing-10", "ing-25", "ing-18", "ing-21", "ing-26", "ing-39"],
  "ascenso-reubicacion": ["asc-39", "asc-31", "asc-35", "asc-34", "asc-32", "asc-24", "asc-14", "asc-40", "asc-12", "asc-25"],
  coordinador: ["coo-33", "coo-39", "coo-34", "coo-29", "coo-26", "coo-18", "coo-21", "coo-40", "coo-31", "coo-37"],
  rector: ["rec-24", "rec-11", "rec-33", "rec-35", "rec-34", "rec-22", "rec-30", "rec-38", "rec-31", "rec-9"],
};

export function orderTrial(bank: string, questions: PracticeQuestion[]): PracticeQuestion[] {
  const order = ORDER[bank];
  if (!order) return questions;
  const pos = (id: string) => { const i = order.indexOf(id); return i < 0 ? order.length : i; };
  return [...questions].sort((a, b) => pos(a.id) - pos(b.id));
}
