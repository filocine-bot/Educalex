// Etiquetas, tipos y reglas de bloques (sin preguntas): se pueden usar en el navegador.
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-types";

export type ComponentId = string;
export type ExamComponent = { id: ComponentId; group: "comunes" | "pedagogicas" | "areas"; title: string; what: string; questions: PracticeQuestion[]; basis?: string; blockSize?: number; blockNames?: string[]; blockSizes?: number[]; free?: PracticeQuestion[] };
export type Block = { id: string; label: string; from: number; to: number; questions: PracticeQuestion[] };

export const GROUP_LABEL: Record<SimulationProfile, { comunes: string; propio: string; intro: string }> = {
  "ingreso-docente": { comunes: "Componentes comunes", propio: "Conocimientos disciplinares y competencias pedagógicas", intro: "Prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1): componentes comunes y conocimientos disciplinares y competencias pedagógicas del docente." },
  coordinador: { comunes: "Prueba de aptitudes y competencias básicas · 260 preguntas", propio: "Prueba psicotécnica · competencias comportamentales · 140 preguntas", intro: "Organizada como la CNSC (Anexo Técnico 2026, numerales 2.1 y 2.2): la prueba de aptitudes y competencias básicas se organiza en tres carpetas: componentes generales (lectura crítica 20 y razonamiento cuantitativo 20), competencias blandas (cuatro carpetas de 25) y conocimientos del cargo (cuatro gestiones de 30); la psicotécnica tiene siete carpetas de 20, una por competencia comportamental del directivo docente." },
  rector: { comunes: "Prueba de aptitudes y competencias básicas · 260 preguntas", propio: "Prueba psicotécnica · competencias comportamentales · 140 preguntas", intro: "Organizada como la CNSC (Anexo Técnico 2026, numerales 2.1 y 2.2): la prueba de aptitudes y competencias básicas se organiza en tres carpetas: componentes generales (lectura crítica 20 y razonamiento cuantitativo 20), competencias blandas (cuatro carpetas de 25) y conocimientos del cargo (cuatro gestiones de 30); la psicotécnica tiene siete carpetas de 20, una por competencia comportamental del directivo docente. Incluye además la carpeta Director rural, con la misma estructura de 410 preguntas (10 gratis y 400 con la preparación) en centros educativos rurales de preescolar y primaria." },
  "ascenso-reubicacion": { comunes: "", propio: "Prueba pedagógica escrita", intro: "Evaluación para ascenso y reubicación (MEN, Decreto Ley 1278): prueba pedagógica escrita sobre tu práctica." },
};

export const AREA_GROUP_LABEL = "Pruebas por área disciplinar";
/** Rector (21 dic 2026): su única carpeta «por área» es la del cargo de director rural. */
export const areaGroupLabel = (profile: string) => profile === "rector" ? "Carpeta del cargo: Director rural" : AREA_GROUP_LABEL;

/** Preguntas gratis por área: el bloque 1, hasta 10 preguntas. */
export const AREA_FREE_MAX = 10;

/** Bloques de 10 preguntas (o del tamaño que fije el componente, p. ej. 25 por eje en preescolar); un resto menor de 5 se suma al último bloque. */
export function blocksOf(c: ExamComponent): Block[] {
  const out: Block[] = [];
  // Carpetas por área (19 dic 2026): tamaños explícitos por bloque, sin fusionar el último.
  if (c.blockSizes) {
    let i = 0;
    c.blockSizes.forEach((sz, j) => { const n = j + 1, name = c.blockNames?.[j]; out.push({ id: `${c.id}-${n}`, label: name ? `Bloque ${n}: ${name}` : `Bloque ${n}`, from: i + 1, to: i + sz, questions: c.questions.slice(i, i + sz) }); i += sz; });
    return out;
  }
  const size = c.blockSize ?? 10;
  for (let i = 0; i < c.questions.length; i += size) {
    const n = out.length + 1, name = c.blockNames?.[n - 1];
    out.push({ id: `${c.id}-${n}`, label: name ? `Bloque ${n}: ${name}` : `Bloque ${n}`, from: i + 1, to: Math.min(i + size, c.questions.length), questions: c.questions.slice(i, i + size) });
  }
  const last = out[out.length - 1], prev = out[out.length - 2];
  if (last && prev && last.questions.length < 10) { prev.questions.push(...last.questions); prev.to = last.to; out.pop(); }
  return out;
}

/** Aviso único al iniciar cada prueba (Enadis, 19 dic 2026): reemplaza la frase «texto elaborado para este ejercicio» de cada contexto. */
export const CASOS_SIMULADOS = "Los casos, textos y datos de las preguntas son simulados: los elaboró EDUCALEX para practicar y no corresponden a instituciones ni personas reales.";
