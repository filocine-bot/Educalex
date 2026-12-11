import { levelsFor } from "@/lib/game-engine";
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-bank";
import { rectorPropias2026 } from "@/lib/bank-v3/rector-propias-2026";
import { rectorBanco2026 } from "@/lib/bank-v3/rector-banco-2026";
import { complementos2026 } from "@/lib/bank-v3/complementos-2026";
import { coordinadorPropias2026 } from "@/lib/bank-v3/coordinador-propias-2026";
import { ascensoNuevas2026 } from "@/lib/bank-v3/ascenso-nuevas-2026";
import { ingresoMatematicas } from "@/lib/bank-v3/areas/ingreso-matematicas";
import { ingresoSociales } from "@/lib/bank-v3/areas/ingreso-sociales";
import { ingresoLengua } from "@/lib/bank-v3/areas/ingreso-lengua";
import { ingresoNaturales } from "@/lib/bank-v3/areas/ingreso-naturales";
import { ingresoIngles } from "@/lib/bank-v3/areas/ingreso-ingles";
import { ingresoEducacionFisica } from "@/lib/bank-v3/areas/ingreso-educacion-fisica";
import { ascensoEducacionFisica } from "@/lib/bank-v3/areas/ascenso-educacion-fisica";
import { ascensoMatematicas } from "@/lib/bank-v3/areas/ascenso-matematicas";
import { ascensoLengua } from "@/lib/bank-v3/areas/ascenso-lengua";
import { ascensoSociales } from "@/lib/bank-v3/areas/ascenso-sociales";
import { ascensoNaturales } from "@/lib/bank-v3/areas/ascenso-naturales";
import { ascensoIngles } from "@/lib/bank-v3/areas/ascenso-ingles";

export type ComponentId = string;
export type ExamComponent = { id: ComponentId; group: "comunes" | "pedagogicas" | "areas"; title: string; what: string; questions: PracticeQuestion[]; basis?: string };
export type Block = { id: string; label: string; from: number; to: number; questions: PracticeQuestion[] };

const all = (bank: Parameters<typeof levelsFor>[0]) => levelsFor(bank).flatMap(l => l.questions);
const byLevel = (qs: PracticeQuestion[]) => [...qs].sort((a, b) => (a.level ?? 0) - (b.level ?? 0));

export const GROUP_LABEL: Record<SimulationProfile, { comunes: string; propio: string; intro: string }> = {
  "ingreso-docente": { comunes: "Componentes comunes", propio: "Conocimientos disciplinares y competencias pedagógicas", intro: "Prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1): componentes comunes y conocimientos disciplinares y competencias pedagógicas del docente." },
  coordinador: { comunes: "Componentes comunes", propio: "Conocimientos disciplinares y competencias pedagógicas (funciones del cargo de coordinador)", intro: "Prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1): componentes comunes y funciones del coordinador." },
  rector: { comunes: "Componentes comunes", propio: "Conocimientos disciplinares y competencias pedagógicas (funciones del cargo de rector)", intro: "Prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1): componentes comunes y funciones del rector." },
  "ascenso-reubicacion": { comunes: "", propio: "Prueba pedagógica escrita", intro: "Evaluación para ascenso y reubicación (MEN, Decreto Ley 1278): prueba pedagógica escrita sobre tu práctica." },
};

/** Componentes de la prueba por cargo (Anexo Técnico 2026, numeral 2.1; ascenso: Resolución MEN 018987 de 2025). */
export function examComponents(profile: SimulationProfile): ExamComponent[] {
  // Rector y Coordinador suman sus preguntas propias de contexto directivo a los componentes comunes y a gestión académica.
  const extra = profile === "rector" ? [...rectorPropias2026, ...rectorBanco2026] : profile === "coordinador" ? coordinadorPropias2026 : [];
  const nucleo = [...extra.filter(q => /^(Lectura crítica|Razonamiento cuantitativo)$/.test(q.competency)), ...extra.filter(q => q.competency === "Competencias blandas").map(q => ({ ...q, competency: (profile === "rector" ? "Blandas · liderazgo directivo" : "Blandas · liderazgo y convivencia") })), ...all("nucleo-comun")];
  const own = [...all(profile), ...extra.filter(q => q.competency === "Gestión académica"), ...(profile === "ascenso-reubicacion" ? ascensoNuevas2026 : []), ...complementos2026.filter(c => c.profile === profile).map(c => c.question), ...(profile === "rector" ? rectorBanco2026.filter(q => !/^(Lectura crítica|Razonamiento cuantitativo|Competencias blandas|Gestión académica)$/.test(q.competency)) : [])];
  const pick = (qs: PracticeQuestion[], re: RegExp) => byLevel(qs.filter(q => re.test(q.competency)));
  const comunes: ExamComponent[] = [
    { id: "lectura", group: "comunes", title: "Lectura crítica", what: "Comprender, interpretar y evaluar textos.", questions: pick(nucleo, /^Lectura crítica$/) },
    { id: "cuantitativo", group: "comunes", title: "Razonamiento cuantitativo", what: "Datos, porcentajes y problemas escolares.", questions: pick(nucleo, /^Razonamiento cuantitativo$/) },
    { id: "blandas", group: "comunes", title: "Competencias blandas", what: "Liderazgo, ética, trabajo en equipo y ciudadanía.", questions: pick(nucleo, /^Blandas/) },
  ];
  const propio: Record<SimulationProfile, ExamComponent[]> = {
    "ingreso-docente": [
      { id: "ensenar", group: "pedagogicas", title: "Pedagógica: enseñar", what: "Planear, enseñar y orientar el aprendizaje.", questions: [...pick(nucleo, /enseñar/), ...pick(own, /^Didáctica$/)] },
      { id: "evaluar", group: "pedagogicas", title: "Pedagógica: evaluar", what: "Evaluación formativa, SIEE y retroalimentación.", questions: [...pick(nucleo, /evaluar/), ...pick(own, /^Evaluación$/)] },
      { id: "incluir", group: "pedagogicas", title: "Pedagógica: incluir", what: "Inclusión, DUA y PIAR.", questions: pick(own, /^Inclusión$/) },
      { id: "convivencia", group: "pedagogicas", title: "Convivencia y contexto escolar", what: "Convivencia, participación y marco de la carrera docente.", questions: pick(own, /^(Convivencia|Participación escolar|Fundamentos normativos|Carrera docente)$/) },
    ],
    coordinador: [
      { id: "academica", group: "pedagogicas", title: "Gestión académica", what: "Currículo, evaluación y SIEE, planeación y resultados.", questions: pick(own, /^Gestión académica$/) },
      { id: "acompanamiento", group: "pedagogicas", title: "Acompañamiento e inclusión", what: "Acompañamiento docente, inclusión y PIAR.", questions: pick(own, /^(Acompañamiento docente|Inclusión y PIAR)$/) },
      { id: "directiva", group: "pedagogicas", title: "Gestión directiva y administrativa", what: "Gobierno escolar, planeación y procesos administrativos.", questions: pick(own, /^Gestión directiva y administrativa$/) },
      { id: "convivencia", group: "pedagogicas", title: "Convivencia y mediación", what: "Ruta de Atención Integral, comité y mediación.", questions: pick(own, /^Convivencia y mediación$/) },
    ],
    rector: [
      { id: "directiva", group: "pedagogicas", title: "Gestión directiva", what: "PEI, gobierno escolar, liderazgo, Guía 34 y PMI.", questions: pick(own, /^(PEI y gobierno escolar|Liderazgo|Guía 34 y PMI)$/) },
      { id: "administrativa", group: "pedagogicas", title: "Gestión administrativa y financiera", what: "Fondo de Servicios Educativos, presupuesto y talento humano.", questions: pick(own, /^(Gestión financiera y talento humano|Gestión institucional)$/) },
      { id: "convivencia", group: "pedagogicas", title: "Gestión académica y convivencia", what: "Gestión académica, evaluación, convivencia escolar y acompañamiento institucional.", questions: pick(own, /^(Gestión académica|Convivencia escolar)$/) },
    ],
    "ascenso-reubicacion": [
      { id: "practica", group: "pedagogicas", title: "Práctica pedagógica", what: "Planeación, praxis y ambiente de aula.", questions: pick(own, /^Práctica pedagógica$/) },
      { id: "evaluar", group: "pedagogicas", title: "Evaluación formativa", what: "Evaluación de los aprendizajes y retroalimentación.", questions: pick(own, /^Evaluación formativa$/) },
      { id: "reflexion", group: "pedagogicas", title: "Reflexión docente", what: "Contexto de la práctica y reflexión sobre el desempeño.", questions: pick(own, /^Reflexión docente$/) },
      { id: "incluir", group: "pedagogicas", title: "Inclusión y diversidad", what: "Atención a la diversidad en el aula.", questions: pick(own, /^Inclusión y diversidad$/) },
      { id: "carrera", group: "pedagogicas", title: "Carrera y proceso", what: "Escalafón, requisitos e instrumentos del proceso.", questions: pick(own, /^Carrera y proceso$/) },
    ],
  };
  return [...(profile === "ascenso-reubicacion" ? [] : comunes), ...propio[profile], ...AREA_TESTS[profile]].filter(c => c.questions.length > 0);
}

/** Bloques de 10 preguntas, de menor a mayor dificultad; un resto menor de 5 se suma al último bloque. */
export function blocksOf(c: ExamComponent): Block[] {
  const out: Block[] = [];
  for (let i = 0; i < c.questions.length; i += 10) out.push({ id: `${c.id}-${out.length + 1}`, label: `Bloque ${out.length + 1}`, from: i + 1, to: Math.min(i + 10, c.questions.length), questions: c.questions.slice(i, i + 10) });
  const last = out[out.length - 1], prev = out[out.length - 2];
  if (last && prev && last.questions.length < 5) { prev.questions.push(...last.questions); prev.to = last.to; out.pop(); }
  return out;
}

/** Pruebas por área disciplinar (30 preguntas cada una). Se agregan las áreas a medida que se terminan y revisan. */
export const AREA_TESTS: Record<SimulationProfile, ExamComponent[]> = {
  "ingreso-docente": [
    { id: "matematicas", group: "areas", title: "Matemáticas", what: "Pensamientos numérico, espacial, métrico, aleatorio y variacional, y su didáctica.", questions: byLevel(ingresoMatematicas), basis: "ejes de la guía CNSC–ICFES anterior y Estándares del MEN (2006)" },
    { id: "lengua", group: "areas", title: "Lengua castellana", what: "Lingüística, gramática textual, producción escrita, literatura, medios, argumentación y didáctica.", questions: byLevel(ingresoLengua), basis: "competencias de Lectura Crítica del ICFES, Lineamientos de Lengua Castellana (1998) y Estándares del MEN (2006)" },
    { id: "naturales", group: "areas", title: "Ciencias naturales", what: "Biología, química, física, ciencia-tecnología-sociedad, educación ambiental y didáctica de las ciencias.", questions: byLevel(ingresoNaturales), basis: "competencias de Ciencias Naturales del ICFES, Lineamientos (1998) y Estándares del MEN (2006)" },
    { id: "ingles", group: "areas", title: "Inglés", what: "Competencia lingüística, pragmática y sociolingüística, y didáctica del inglés. Preguntas en inglés.", questions: byLevel(ingresoIngles), basis: "competencia comunicativa del MCER, Guía 22 del MEN (2006) y Lineamientos de Idiomas Extranjeros (1999)" },
    { id: "sociales", group: "areas", title: "Ciencias sociales", what: "Historia, geografía, Constitución, economía, diversidad, paz y problemáticas actuales.", questions: byLevel(ingresoSociales), basis: "competencias de Sociales y Ciudadanas del ICFES, Estándares del MEN (2006) y Lineamientos de Ciencias Sociales (2026)" },
    { id: "educacion-fisica", group: "areas", title: "Educación física", what: "Disciplinar: competencias motriz, expresiva corporal y axiológica corporal, actividad física y salud, y juego y deporte educativo. Pedagógico: planeación, didáctica, evaluación, inclusión (PIAR) y convivencia escolar.", questions: byLevel(ingresoEducacionFisica), basis: "competencias pedagógicas para evaluar, formar y enseñar (Anexo Técnico CNSC 2026, numeral 2.1), Lineamientos curriculares (MEN, 2000), Orientaciones pedagógicas (MEN, Documento 15, 2010) y Orientaciones curriculares de Educación Física, Recreación y Deportes (MEN, 2022), y formato de ítems de la guía de orientación CNSC de 2022" },
  ],
  "ascenso-reubicacion": [
    { id: "matematicas", group: "areas", title: "Matemáticas", what: "Casos de enseñanza de las matemáticas: contexto, planeación, praxis y ambiente de aula.", questions: byLevel(ascensoMatematicas), basis: "criterios de la prueba pedagógica para docente de aula (Resolución MEN 018987 de 2025, art. 10) aplicados a la enseñanza de las matemáticas" },
    { id: "lengua", group: "areas", title: "Lengua castellana", what: "Casos de enseñanza de la lectura, la escritura, la oralidad y la literatura.", questions: byLevel(ascensoLengua), basis: "criterios de la prueba pedagógica para docente de aula (Resolución MEN 018987 de 2025, art. 10) aplicados a la enseñanza de la lengua castellana" },
    { id: "naturales", group: "areas", title: "Ciencias naturales", what: "Casos de enseñanza de las ciencias: indagación, modelos, laboratorio y educación ambiental.", questions: byLevel(ascensoNaturales), basis: "criterios de la prueba pedagógica para docente de aula (Resolución MEN 018987 de 2025, art. 10) aplicados a la enseñanza de las ciencias naturales" },
    { id: "ingles", group: "areas", title: "Inglés", what: "Casos de enseñanza del inglés: comprensión, interacción oral, escritura y evaluación.", questions: byLevel(ascensoIngles), basis: "criterios de la prueba pedagógica para docente de aula (Resolución MEN 018987 de 2025, art. 10) aplicados a la enseñanza del inglés" },
    { id: "sociales", group: "areas", title: "Ciencias sociales", what: "Casos de enseñanza de la historia, la geografía y la formación ciudadana.", questions: byLevel(ascensoSociales), basis: "criterios de la prueba pedagógica para docente de aula (Resolución MEN 018987 de 2025, art. 10) aplicados a la enseñanza de las ciencias sociales" },
    { id: "educacion-fisica", group: "areas", title: "Educación física", what: "Disciplinar: competencias motriz, expresiva corporal y axiológica corporal, actividad física y salud, y juego y deporte educativo. Pedagógico: planeación, didáctica, evaluación, inclusión (PIAR) y convivencia escolar.", questions: byLevel(ascensoEducacionFisica), basis: "competencias pedagógicas para evaluar, formar y enseñar (Anexo Técnico CNSC 2026, numeral 2.1), Lineamientos curriculares (MEN, 2000), Orientaciones pedagógicas (MEN, Documento 15, 2010) y Orientaciones curriculares de Educación Física, Recreación y Deportes (MEN, 2022), y formato de ítems de la guía de orientación CNSC de 2022" },
  ],
  coordinador: [],
  rector: [],
};
export const AREA_GROUP_LABEL = "Pruebas por área disciplinar";
