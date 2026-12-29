// Tipos de las preguntas (sin contenido): se pueden usar en el navegador.
import type { PagePath } from "@/lib/educalex-sitemap";

export type SimulationProfile = "ingreso-docente" | "ascenso-reubicacion" | "rector" | "coordinador";
/** Tabla o gráfico que acompaña la situación (preguntas de interpretación y representación). */
export type QuestionFigure =
  | { kind: "table"; caption: string; head: string[]; rows: string[][] }
  | { kind: "line"; caption: string; xLabel: string; yLabel: string; points: [number, number][]; yMax: number; yStep: number }
  | { kind: "pie"; caption: string; slices: [string, number][] }
  | { kind: "plan"; caption: string; w: number; h: number; unit: string; label: string }
  | { kind: "sign"; caption: string; tone: "notice" | "warning" | "info" | "ad" | "museum"; heading: string; body: string[]; footer?: string }
  | { kind: "comic"; caption: string; panels: { scene?: string; speech: { who: string; says: string; side: "left" | "right" }[] }[] };
export type PracticeQuestion = {
  id: string;
  figure?: QuestionFigure;
  /** Nivel de complejidad: 1 identificar · 2 aplicar · 3 analizar · 4 evaluar y decidir. */
  level?: 1 | 2 | 3 | 4;
  competency: string;
  /** Título corto que presenta el caso (prueba gratis). */
  title?: string;
  /** Situación o caso (estructura tipo ICFES): se muestra antes de la tarea. */
  context?: string;
  /** Tarea de evaluación: lo que se pide resolver. */
  prompt: string;
  options: [string, string, string, string];
  correct: number;
  explanation: string;
  reference: string;
  documentId: string;
  course: PagePath;
};
export type PracticeBank = { title: string; questions: PracticeQuestion[] };

export const PRACTICE_EXAM_VERSION = "practice-v3" as const;
export type PracticeExamVersion = "practice-v1" | "practice-v2" | "practice-v3";
export const PRACTICE_QUESTION_COUNT = 40;
