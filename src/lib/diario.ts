import type { SimulationProfile } from "@/lib/simulation-bank";
import { GUIA34_INDEX_URL, GUIA34_UPDATE_URL } from "@/lib/guia-34-content";

/**
 * DIARIO EDUCALEX — actualidad educativa y normativa.
 * Solo publicaciones verificadas en fuente oficial. Para publicar, se agrega una entrada al inicio de la lista
 * (fecha, categoría, tipo, fuente oficial con enlace y programa relacionado). Nada sin fuente.
 */
export const DIARIO_CATEGORIES = ["Concurso docente", "Ascenso y reubicación", "Decreto 1278", "Guía 34", "Gestión institucional", "Convivencia escolar", "Educación inclusiva", "Actualidad educativa", "Novedades MEN, CNSC e ICFES"] as const;
export type DiarioCategory = typeof DIARIO_CATEGORIES[number];
export type DiarioPost = {
  id: string; date: string; isoDate: string; category: DiarioCategory; type: "Noticia" | "Explicación normativa" | "Pregunta pedagógica" | "Video" | "Artículo" | "Infografía";
  title: string; summary: string; body: string[]; source: { name: string; url: string }; program: SimulationProfile; cta: string;
};

export const DIARIO_POSTS: DiarioPost[] = [
  { id: "vacantes-reservadas-2259", date: "dic. 2026", isoDate: "2026-12-05", category: "Novedades MEN, CNSC e ICFES", type: "Noticia",
    title: "Concurso docente 2026: las vacantes reservadas para personas con discapacidad ahora son 2.259",
    summary: "La CNSC informa 2.259 vacantes reservadas para personas con discapacidad; la Resolución 11673 había anunciado 2.255.",
    body: ["La inscripción es gratuita en SIMO, con certificado de discapacidad, hasta el 15 de enero de 2027.", "Las demás vacantes del concurso se abren después; la CNSC indicó febrero de 2027 como fecha preliminar."],
    source: { name: "CNSC", url: "https://www.cnsc.gov.co/inscripciones-abiertas-proceso-de-seleccion-docentes-y-directivos-docentes-2026-para-personas-con" }, program: "ingreso-docente",
    cta: "¿Te inscribiste? Practica con preguntas tipo concurso y retroalimentación normativa." },
  { id: "oferta-31211-vacantes", date: "19 nov. 2026", isoDate: "2026-11-19", category: "Concurso docente", type: "Noticia",
    title: "La oferta definitiva del concurso docente sube a 31.211 vacantes",
    summary: "El Acuerdo 325 del 19 de noviembre de 2026 modifica el Acuerdo 303 del 21 de octubre, a solicitud de Riohacha y Malambo.",
    body: ["La oferta pasa de 31.163 a 31.211 vacantes.", "Consulta la OPEC de tu entidad territorial en SIMO antes de inscribirte."],
    source: { name: "CNSC · Convocatoria docentes y directivos docentes 2026", url: "https://www.cnsc.gov.co/convocatorias/docentes-y-directivos-docentes-2026" }, program: "ingreso-docente",
    cta: "Prepárate para la prueba eliminatoria con simulacros por componentes." },
  { id: "puntaje-minimo-eliminatoria", date: "Vigente", isoDate: "2016-12-07", category: "Concurso docente", type: "Explicación normativa",
    title: "¿Cuál es el puntaje mínimo de la prueba eliminatoria?",
    summary: "La prueba de aptitudes y competencias básicas es la única eliminatoria: 60/100 para docentes y 70/100 para directivos docentes.",
    body: ["Si no alcanzas ese puntaje, no continúas en el concurso. Por eso conviene practicar con tiempo y conocer tus temas por reforzar."],
    source: { name: "Decreto 2038 de 2016", url: "https://normograma.icfes.gov.co/docs/pdf/decreto_2038_2016.pdf" }, program: "ingreso-docente",
    cta: "Mide tu nivel con la prueba gratis de 10 preguntas." },
  { id: "guia-34-autoevaluacion", date: "dic. 2026", isoDate: "2026-12-09", category: "Guía 34", type: "Explicación normativa",
    title: "Semana de desarrollo institucional: la autoevaluación con la Guía 34",
    summary: "La Guía 34 del MEN evalúa cuatro áreas de gestión con una escala de cuatro niveles y se aplica en tres etapas.",
    body: ["Áreas de gestión: directiva, académica, administrativa y financiera, y de la comunidad.", "Escala de valoración: existencia, pertinencia, apropiación y mejoramiento continuo.", "Etapas: autoevaluación institucional, formulación del Plan de Mejoramiento y seguimiento.", "En 2026 el MEN publicó la actualización de la Guía 34 como Ruta de Mejoramiento Institucional."],
    source: { name: "Ministerio de Educación Nacional · Guía 34", url: GUIA34_INDEX_URL }, program: "rector",
    cta: "¿Quieres resolver casos de gestión institucional? Prepárate con EDUCALEX." },
  { id: "guia-34-actualizacion-2026", date: "2026", isoDate: "2026", category: "Gestión institucional", type: "Noticia",
    title: "El MEN actualizó la Guía 34: Ruta de Mejoramiento Institucional",
    summary: "El Ministerio de Educación publicó la actualización de la Guía 34 para orientar el mejoramiento institucional.",
    body: ["Consulta el documento oficial y compáralo con la versión de 2008 que usan muchas instituciones para su autoevaluación."],
    source: { name: "Ministerio de Educación Nacional", url: GUIA34_UPDATE_URL }, program: "coordinador",
    cta: "Practica la gestión académica y directiva con casos situacionales." },
  { id: "caso-tipo-i-ley-1620", date: "dic. 2026", isoDate: "2026-12-06", category: "Convivencia escolar", type: "Pregunta pedagógica",
    title: "Dos estudiantes se empujaron en el patio: ¿suspensión o mediación?",
    summary: "Una situación tipo I de la Ley 1620 de 2013 se atiende con una ruta pedagógica: reunir a las partes, mediar y hacer seguimiento al acuerdo.",
    body: ["Suspender suena firme, pero en una situación tipo I la ruta de atención integral es pedagógica.", "Este tipo de caso es frecuente en las pruebas para docentes y directivos."],
    source: { name: "Ley 1620 de 2013", url: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=52287" }, program: "coordinador",
    cta: "¿Quieres aprender a resolver casos de convivencia? Prepárate con EDUCALEX." },
  { id: "decreto-1278-estatuto", date: "Vigente", isoDate: "2002-06-19", category: "Decreto 1278", type: "Explicación normativa",
    title: "Decreto 1278 de 2002: el Estatuto de Profesionalización Docente",
    summary: "Regula el ingreso, la permanencia, el ascenso y la reubicación de los docentes y directivos docentes vinculados desde 2002.",
    body: ["El ingreso a la carrera es por concurso de méritos.", "El ascenso y la reubicación salarial dependen de la evaluación definida por el Estatuto y sus reglamentos."],
    source: { name: "Decreto 1278 de 2002", url: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=5353" }, program: "ascenso-reubicacion",
    cta: "Prepárate para el ascenso con práctica pedagógica y evaluación formativa." },
];
