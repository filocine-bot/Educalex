// Infografía de estudio por norma (Enadis, 22 dic 2026), con el estilo de la muestra que ella compartió:
// encabezado de marca, tarjetas por artículo con ícono, «¿Cuándo se aplica en la escuela?» y pie con fuente.
// Solo contenido verificado en el texto oficial de la norma, con su artículo.

export type StudyIcon = "doc" | "family" | "target" | "levels" | "areas" | "pei" | "rules" | "council" | "eval" | "inclusion" | "shield" | "route";
export type StudyArticle = { art: string; tema: string; dice: string; icon: StudyIcon };
export type StudyMoment = { cuando: string; que: string; arts: string };
export type DocStudy = { lema: string; articulos: StudyArticle[]; momentos: StudyMoment[]; fuente: string; /** «cuando»: momentos del año; «como»: pasos de aplicación. */ modo?: "cuando" | "como" };

export const docStudy: Record<string, DocStudy> = {
  "ley-115-1994": {
    lema: "Ley General de Educación · Colombia · 8 de febrero de 1994",
    articulos: [
      { art: "Art. 1", tema: "Objeto", dice: "Regula el servicio público educativo y promueve la formación integral de la persona.", icon: "doc" },
      { art: "Arts. 4 a 7", tema: "Calidad y comunidad", dice: "Estado, sociedad y familia velan por la calidad; la comunidad educativa participa en la institución.", icon: "family" },
      { art: "Art. 5", tema: "Fines", dice: "Trece fines: desarrollo de la personalidad, derechos humanos, paz, ciencia, cultura y ambiente.", icon: "target" },
      { art: "Art. 11", tema: "Niveles", dice: "Preescolar (mínimo un grado obligatorio), primaria (1.° a 5.°), secundaria (6.° a 9.°) y media (10.° y 11.°).", icon: "levels" },
      { art: "Art. 23", tema: "Áreas obligatorias", dice: "Nueve áreas obligatorias y fundamentales que ocupan mínimo el 80 % del plan de estudios de la básica.", icon: "areas" },
      { art: "Arts. 73 y 76 a 79", tema: "PEI, currículo y plan de estudios", dice: "Cada institución define su PEI, currículo y plan de estudios, con autonomía para adaptar áreas a la región.", icon: "pei" },
      { art: "Art. 87", tema: "Manual de convivencia", dice: "Define derechos y obligaciones de los estudiantes; padres y estudiantes lo aceptan al firmar la matrícula.", icon: "rules" },
      { art: "Arts. 142 a 145", tema: "Gobierno escolar", dice: "Rector, consejo directivo y consejo académico, con participación de docentes, familias y estudiantes.", icon: "council" },
    ],
    momentos: [
      { cuando: "Matrícula", que: "Familias y estudiantes conocen y aceptan el manual de convivencia.", arts: "Art. 87" },
      { cuando: "Inicio del año", que: "Se conforma el gobierno escolar y se ajusta el plan de estudios.", arts: "Arts. 23, 77 y 142 a 145" },
      { cuando: "Durante el año", que: "El PEI y los fines orientan la enseñanza y los proyectos.", arts: "Arts. 5 y 73" },
      { cuando: "Cierre del año", que: "Evaluación institucional y propuestas de mejora.", arts: "Art. 84" },
    ],
    fuente: "Ley 115 de 1994 · Función Pública (Gestor Normativo)",
  },
  "piar": {
    lema: "Decreto 1421 de 2017 · Educación inclusiva · Compilado en el Decreto 1075 de 2015",
    articulos: [
      { art: "Art. 2.3.3.5.1.4", tema: "Definiciones", dice: "Ajustes razonables, DUA y PIAR: apoyos y adaptaciones según las necesidades de cada estudiante.", icon: "doc" },
      { art: "Art. 2.3.3.5.2.3.3", tema: "Acceso", dice: "La discapacidad no puede ser motivo para negar el cupo. Sin diagnóstico, se matricula y se remite a la secretaría.", icon: "shield" },
      { art: "Art. 2.3.3.5.2.3.5", tema: "Quién y cuándo", dice: "Docente de aula con docente de apoyo, familia y estudiante, en el primer trimestre; se actualiza cada año.", icon: "pei" },
      { art: "Art. 2.3.3.5.2.3.5", tema: "Qué contiene", dice: "Contexto, valoración pedagógica, metas, ajustes curriculares y evaluativos, recursos y actividades para casa.", icon: "inclusion" },
      { art: "Art. 2.3.3.5.2.3.6", tema: "Acta de acuerdo", dice: "La firman acudiente, directivo, docente de apoyo y docentes; cada uno recibe copia para hacer seguimiento.", icon: "rules" },
      { art: "Art. 2.3.3.5.2.3.7", tema: "Informe anual", dice: "Si hay ajustes en la evaluación, se anexa al boletín final un informe anual de competencias.", icon: "eval" },
      { art: "Art. 2.3.3.5.2.3.8", tema: "Historia escolar", dice: "Es confidencial. Si el estudiante se traslada, pasa al nuevo colegio, que actualiza el PIAR.", icon: "route" },
      { art: "Art. 2.3.3.5.2.3.12", tema: "Familias", dice: "Matricular cada año, aportar información, cumplir el PIAR y el acta, y hacer veeduría.", icon: "family" },
    ],
    momentos: [
      { cuando: "Matrícula", que: "Se recibe al estudiante sin negar el cupo; si falta el diagnóstico, se remite a la secretaría.", arts: "Art. 2.3.3.5.2.3.3" },
      { cuando: "Primer trimestre", que: "Se elabora el PIAR con la familia y se firma el acta de acuerdo.", arts: "Arts. 2.3.3.5.2.3.5 y 2.3.3.5.2.3.6" },
      { cuando: "Durante el año", que: "Seguimiento periódico a los ajustes, según el sistema de evaluación.", arts: "Art. 2.3.3.5.2.3.5" },
      { cuando: "Cierre del año", que: "Informe anual de competencias con el boletín final.", arts: "Art. 2.3.3.5.2.3.7" },
    ],
    fuente: "Decreto 1421 de 2017 · Función Pública (Gestor Normativo)",
  },
  "ley-1620-2013": {
    lema: "Sistema Nacional de Convivencia Escolar · Colombia · 15 de marzo de 2013",
    articulos: [
      { art: "Art. 2", tema: "Acoso y ciberacoso", dice: "Agresión intencional y repetida, con desigualdad de poder; el ciberacoso usa internet, redes o celulares.", icon: "shield" },
      { art: "Art. 12", tema: "Comité escolar", dice: "Lo preside el rector; lo integran personero, orientador, coordinador (si lo hay), presidentes de padres y estudiantes y un docente.", icon: "council" },
      { art: "Art. 13", tema: "Funciones del comité", dice: "Resuelve conflictos, promueve la convivencia, convoca conciliación y activa la ruta en los casos que lo requieren.", icon: "rules" },
      { art: "Arts. 17 y 18", tema: "Institución y rector", dice: "Revisar cada año el PEI, el manual y el SIEE, y liderar el comité y los protocolos de la ruta.", icon: "pei" },
      { art: "Art. 19", tema: "Docentes", dice: "Identificar, reportar y hacer seguimiento a los casos de acoso y violencia, según el manual y la ruta.", icon: "eval" },
      { art: "Art. 21", tema: "Manual de convivencia", dice: "Incluye la ruta, sus protocolos, derechos, deberes y debido proceso; se construye con la comunidad.", icon: "doc" },
      { art: "Art. 22", tema: "Familias", dice: "Participar en la convivencia y en la revisión del manual, acompañar a sus hijos y conocer la ruta.", icon: "family" },
      { art: "Arts. 29 a 31", tema: "Ruta de Atención Integral", dice: "Cuatro componentes: promoción, prevención, atención y seguimiento, con protocolos para cada caso.", icon: "route" },
    ],
    momentos: [
      { cuando: "Inicio del año", que: "Se conforma el comité escolar de convivencia y se socializa el manual.", arts: "Arts. 12 y 21" },
      { cuando: "Todo el año", que: "Promoción y prevención: clima escolar, competencias ciudadanas y formación.", arts: "Arts. 17 y 30" },
      { cuando: "Ante un caso", que: "Se identifica, se reporta al comité y se activa el protocolo de atención.", arts: "Arts. 19 y 31" },
      { cuando: "Cada año", que: "Revisión del PEI, el manual y el sistema de evaluación; seguimiento a los casos.", arts: "Arts. 17, 18 y 30" },
    ],
    fuente: "Ley 1620 de 2013 · Función Pública (Gestor Normativo)",
  },
  "lineamientos-formacion-integral": {
    lema: "MEN · Segunda versión · Junio de 2026 · Preescolar, básica y media",
    articulos: [
      { art: "pp. 33–34", tema: "Formación integral", dice: "Proceso centrado en el estudiante como sujeto activo de derechos, que se desarrolla durante toda la vida.", icon: "target" },
      { art: "pp. 35–36", tema: "Ejes relacionales", dice: "La relación consigo mismo/a, con otras personas, con la vida y el entorno, y con el mundo y las tecnologías.", icon: "family" },
      { art: "pp. 37–39", tema: "Elementos articuladores", dice: "Integración curricular, flexibilización (incluido el DUA) y ética del cuidado.", icon: "inclusion" },
      { art: "pp. 40–45", tema: "Perspectivas étnicas", dice: "Visiones de los pueblos indígenas, afrodescendientes, palenqueros, raizales y Rrom.", icon: "doc" },
      { art: "p. 48", tema: "Nueve dimensiones del ser", dice: "Ambiental, ciudadana y política, cognitiva, comunicativa y creativa, corporal, cultural, ética, histórica y de memoria, y socioemocional.", icon: "levels" },
      { art: "pp. 74–81", tema: "Evaluación para el aprendizaje", dice: "Continua, dialógica y situada: autoevaluación, coevaluación, evidencias y retroalimentación.", icon: "eval" },
      { art: "pp. 83–85", tema: "Principios curriculares", dice: "Coherencia, transversalidad, flexibilidad y armonización.", icon: "pei" },
      { art: "pp. 97–98", tema: "Niveles de apropiación", dice: "Compromiso educativo, autogestión, liderazgo distribuido y cultura escolar.", icon: "council" },
    ],
    momentos: [
      { cuando: "Comprender al estudiante desde el territorio", que: "Leer el territorio y reconocer a los estudiantes como sujetos de derechos, con su diversidad.", arts: "p. 102" },
      { cuando: "Definir un problema social relevante", que: "Elegir un problema del contexto que los estudiantes puedan interpretar críticamente.", arts: "p. 103" },
      { cuando: "Planear", que: "Articular las gestiones y formular preguntas problematizadoras, con planeación flexible.", arts: "p. 104" },
      { cuando: "Actuar", que: "El docente media, participan familias y comunidad, y la evaluación retroalimenta.", arts: "pp. 105–106" },
    ],
    fuente: "MEN, Lineamientos curriculares para la formación integral (segunda versión, junio de 2026)",
    modo: "como",
  },
};

/** Momentos «¿Cuándo se aplica?» para normas cuya infografía usa las ideas clave verificadas de su ficha (22 dic 2026). */
const docMoments: Record<string, StudyMoment[]> = {
  "decreto-1290-2009": [
    { cuando: "Inicio del año", que: "Estudiantes y familias conocen el SIEE: criterios, informes y cómo reclamar.", arts: "Arts. 4, 8 y 12 a 15" },
    { cuando: "Primer período", que: "Promoción anticipada para quien demuestre un desempeño superior.", arts: "Art. 7" },
    { cuando: "Durante el año", que: "Informes periódicos y apoyo a los estudiantes con dificultades.", arts: "Arts. 3 y 4" },
    { cuando: "Cierre del año", que: "Promoción según el SIEE; al no promovido se le garantiza el cupo.", arts: "Arts. 6 y 7" },
  ],
  "decreto-1860-1994": [
    { cuando: "Primeros 30 días de clases", que: "Se elige al personero entre los estudiantes del último grado.", arts: "Art. 28" },
    { cuando: "Inicio del año", que: "Se conforman el consejo directivo y el consejo de estudiantes, por períodos anuales.", arts: "Arts. 20, 21 y 29" },
    { cuando: "Cada mes", que: "Sesiona el consejo directivo, presidido por el rector.", arts: "Art. 21" },
    { cuando: "Al actualizar el PEI", que: "El consejo directivo lo adopta, previa consulta al consejo académico.", arts: "Arts. 14 y 15" },
  ],
  "decreto-1965-2013": [
    { cuando: "Todo el año", que: "El comité escolar de convivencia sesiona al menos cada dos meses.", arts: "Arts. 23 a 25" },
    { cuando: "Situación tipo I", que: "Conflicto sin daño al cuerpo ni a la salud: mediación, con estudiantes mediadores.", arts: "Arts. 40 y 42" },
    { cuando: "Situación tipo II", que: "Acoso, ciberacoso o daño sin incapacidad: atención, familias, comité y reporte.", arts: "Arts. 40 y 43" },
    { cuando: "Situación tipo III", que: "Presunto delito: atención, familias y aviso inmediato a la Policía.", arts: "Arts. 40 y 44" },
  ],
  "decreto-1278-2002": [
    { cuando: "Al ingresar", que: "Período de prueba hasta terminar el año escolar, si se laboraron al menos cuatro meses; se aprueba con 60 %.", arts: "Arts. 12 y 31" },
    { cuando: "Cada año", que: "Evaluación anual de desempeño del docente o directivo.", arts: "Arts. 27 y 32" },
    { cuando: "Para ascender", que: "Evaluación de competencias, voluntaria y al menos cada seis años.", arts: "Art. 35" },
    { cuando: "Al aprobar", que: "Ascenso o reubicación con más del 80 %, en orden de puntaje y según presupuesto.", arts: "Art. 36" },
  ],
  "ley-715-2001": [
    { cuando: "Cada semestre", que: "El rector publica docentes, horarios y carga académica, e informa al consejo directivo.", arts: "Art. 10, nums. 10.15 y 10.17" },
    { cuando: "Durante el año", que: "El rector administra el Fondo de Servicios Educativos según su reglamentación.", arts: "Art. 10, num. 10.16" },
    { cuando: "Al planear", que: "El rector dirige el PEI con la comunidad y formula planes de mejoramiento.", arts: "Art. 10" },
    { cuando: "En la evaluación del rector", que: "Si no la aprueba dos años seguidos, deja el cargo directivo y regresa a la docencia.", arts: "Art. 10, par. 1" },
  ],
  "guia-31": [
    { cuando: "Inicio del año", que: "Evaluador y evaluado pactan las contribuciones individuales y sus evidencias.", arts: "Guía 31, planeación y anexo 5" },
    { cuando: "Durante el año", que: "Seguimiento continuo con base en evidencias del trabajo.", arts: "Guía 31, desarrollo de la evaluación" },
    { cuando: "Cierre del año", que: "Se valora el desempeño y se notifica el resultado; aplica a quien superó el período de prueba y laboró al menos tres meses.", arts: "Decreto 3782 de 2007, art. 5" },
    { cuando: "Después del resultado", que: "Se concerta un plan de desarrollo personal y profesional.", arts: "Decreto 3782 de 2007; Guía 31, seguimiento" },
  ],
  "educacion-integral": [
    { cuando: "Al planear el PEI", que: "La formación integral se incorpora al PEI como compromiso de la institución.", arts: "Lineamientos MEN (2026), pp. 95 y 97" },
    { cuando: "En la jornada escolar", que: "Centros de interés en artes, cultura, deporte y ciencia.", arts: "MEN, Formación Integral" },
    { cuando: "En el aula", que: "Educación CRESE: ciudadana, reconciliación, antirracista, socioemocional y cambio climático.", arts: "MEN, Formación Integral" },
    { cuando: "Durante el año", que: "Evaluación formativa y continua que acompaña el aprendizaje.", arts: "Lineamientos MEN (2026), pp. 74–81" },
  ],
  "dua": [
    { cuando: "Al planear la clase", que: "Se diseña desde el inicio para que todos accedan, anticipando barreras.", arts: "Decreto 1421 de 2017, definiciones" },
    { cuando: "Si no basta", que: "Se hacen ajustes razonables según las necesidades de cada estudiante.", arts: "Decreto 1421 de 2017, definiciones" },
    { cuando: "Primer trimestre", que: "Se elabora el PIAR con la familia y se firma el acta de acuerdo.", arts: "Arts. 2.3.3.5.2.3.5 y 2.3.3.5.2.3.6" },
    { cuando: "Cierre del año", que: "Informe anual de competencias con el boletín final.", arts: "Art. 2.3.3.5.2.3.7" },
  ],
};
const MEJORA: StudyMoment[] = [
  { cuando: "Cierre del año", que: "Autoevaluación institucional por áreas de gestión.", arts: "Ley 115, art. 84; Guía 34" },
  { cuando: "Al planear el año siguiente", que: "Se formula el Plan de Mejoramiento Institucional (PMI) con los resultados.", arts: "Guía 34" },
  { cuando: "Durante el año", que: "Seguimiento permanente a las metas y acciones del PMI.", arts: "Guía 34" },
  { cuando: "Al año siguiente", que: "Nueva autoevaluación: el ciclo de mejoramiento vuelve a empezar.", arts: "Ley 115, art. 84" },
];
for (const id of ["guia-34", "guia-34-actualizacion-2026", "pmi", "evaluacion-institucional"]) docMoments[id] = MEJORA;
for (const id of ["decreto-1421-2017", "orientaciones-inclusion"]) docMoments[id] = docStudy["piar"]!.momentos;
/** El Decreto 1421 usa la misma infografía curada del PIAR (artículos verificados del decreto). */
docStudy["decreto-1421-2017"] = { ...docStudy["piar"]!, lema: "Educación inclusiva · Atención a la población con discapacidad · 2017" };

import type { LibraryDoc } from "@/lib/educalex-sitemap";
import { keyPointsFor } from "@/lib/doc-key-points";
import { applyFor } from "@/lib/doc-apply";

const ICON_RULES: [RegExp, StudyIcon][] = [
  [/comit|consejo|gobierno|rector|directiv/i, "council"], [/famil|padres|acudient|comunidad/i, "family"],
  [/evalua|prueba|puntaje|valoraci|seguimiento|informe/i, "eval"], [/manual|convivencia|disciplin|falta|sanci/i, "rules"],
  [/ruta|etapa|proceso|paso|ciclo|fase/i, "route"], [/derecho|protec|acoso|interés superior|garant|riesgo/i, "shield"],
  [/inclus|discapac|ajuste|DUA|apoyo|étni|rural|socioemoc/i, "inclusion"], [/PEI|currícul|plan|proyecto|mejoramiento/i, "pei"],
  [/fin|objet|meta|propósito|visión/i, "target"], [/nivel|escalaf|grado|ascenso|reubicaci|carrera/i, "levels"],
  [/área|competenc|aprendiz|lectura|STEAM/i, "areas"],
];
const iconFor = (label: string, text: string): StudyIcon => ICON_RULES.find(([r]) => r.test(label))?.[1] ?? ICON_RULES.find(([r]) => r.test(text))?.[1] ?? "doc";
const artLabel = (src: string) => src.replace(/^art\b(?!\.)/i, "Art.");

/** Infografía de estudio de una norma: la curada si existe; si no, armada con las ideas clave y pasos ya verificados de su ficha. */
export function studyFor(doc: LibraryDoc): DocStudy | null {
  const curated = docStudy[doc.id]; if (curated) return { ...curated, modo: curated.modo ?? "cuando" };
  const key = keyPointsFor(doc.id); const steps = applyFor(doc.id);
  if (!key || !steps) return null;
  const sub = doc.nombreOficial.split("—")[1]?.trim();
  const lema = [sub ? sub.charAt(0).toUpperCase() + sub.slice(1) : null, doc.anio && !sub?.includes(String(doc.anio)) ? String(doc.anio) : null].filter(Boolean).join(" · ");
  const lemaFinal = sub ? lema : doc.nombreOficial;
  return {
    modo: docMoments[doc.id] ? "cuando" : "como", lema: lemaFinal,
    articulos: key.points.map((p, i, all) => ({ art: artLabel(/^ídem$/i.test(p.source.trim()) && i > 0 ? all[i - 1]!.source : p.source), tema: p.label, dice: p.text, icon: iconFor(p.label, p.text) })),
    momentos: docMoments[doc.id] ?? steps.map(st => ({ cuando: st.name, que: st.text, arts: st.source })),
    fuente: `${doc.title} · ${doc.entidad}`,
  };
}
