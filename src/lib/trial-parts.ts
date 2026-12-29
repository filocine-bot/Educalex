import type { PracticeQuestion } from "@/lib/simulation-types";

/** La prueba gratis se presenta en dos partes de 5 (decisión de Enadis, 28 dic 2026). */
export const TRIAL_PART = 5;

/** Orden de presentación: primero las de lectura más corta y con temas variados; las lecturas largas van en la parte 2. */
const ORDER: Record<string, string[]> = {
  "ingreso-docente": ["ing-pg-1", "ing-pg-2", "ing-pg-3", "ing-pg-4", "ing-pg-5", "ing-pg-6", "ing-pg-7", "ing-pg-8", "ing-pg-9", "ing-pg-10"],
  "ascenso-reubicacion": ["asc-pg-1", "asc-pg-2", "asc-pg-3", "asc-pg-4", "asc-pg-5", "asc-pg-6", "asc-pg-7", "asc-pg-8", "asc-pg-9", "asc-pg-10"],
  coordinador: ["coo-pg-1", "coo-pg-2", "coo-pg-3", "coo-pg-4", "coo-pg-5", "coo-pg-6", "coo-pg-7", "coo-pg-8", "coo-pg-9", "coo-pg-10"],
  rector: ["rec-pg-1", "rec-pg-2", "rec-pg-3", "rec-pg-4", "rec-pg-5", "rec-pg-6", "rec-pg-7", "rec-pg-8", "rec-pg-9", "rec-pg-10"],
};

export function orderTrial(bank: string, questions: PracticeQuestion[]): PracticeQuestion[] {
  const order = ORDER[bank];
  if (!order) return questions;
  const pos = (id: string) => { const i = order.indexOf(id); return i < 0 ? order.length : i; };
  return [...questions].sort((a, b) => pos(a.id) - pos(b.id));
}
