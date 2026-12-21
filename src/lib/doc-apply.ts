// «Qué contiene» y «Cómo se aplica» de la biblioteca normativa (Enadis, 21 dic 2026).
// Contenido verificado en el texto oficial de cada norma (Gestor Normativo de Función Pública, Diario Oficial o
// micrositios del MEN y la CNSC), con su artículo. Si un dato no se pudo verificar, no se incluye.
import type { DocKeyPoints } from "@/lib/doc-key-points";

export type ApplyStep = { name: string; text: string; source: string };

/** Ideas clave de las normas que aún no las tenían. */
export const docKeyPointsExtra: Record<string, DocKeyPoints> = {
  "decreto-2277-1979": {
    points: [
      { label: "Estructura", text: "Diez capítulos: aplicación, condiciones para ejercer, escalafón, carrera, derechos y régimen disciplinario, capacitación, situaciones administrativas, asimilaciones, ascenso de no titulados y vigencia.", source: "Arts. 1 a 82" },
      { label: "Escalafón", text: "Catorce grados ascendentes; para ascender se combinan título, capacitación y años de experiencia en el grado anterior.", source: "Arts. 8 a 10" },
      { label: "Ingreso", text: "Estar inscrito en el escalafón, ser designado en propiedad y tomar posesión.", source: "Art. 27" },
      { label: "Estabilidad", text: "El educador escalafonado solo puede ser suspendido o destituido después de ser suspendido o excluido del escalafón.", source: "Art. 28" },
      { label: "Permanencia y retiro", text: "Conserva el cargo mientras no sea excluido del escalafón ni llegue a la edad de retiro forzoso; el retiro se da por renuncia, invalidez, edad, destitución o insubsistencia.", source: "Arts. 31 y 68" },
      { label: "Régimen disciplinario", text: "Deberes, prohibiciones, causales de mala conducta (como el abandono del cargo) y sanciones progresivas.", source: "Arts. 44 a 49" },
    ],
    forExam: ["Distinguir los dos estatutos: el Decreto 2277 rige a quienes se vincularon bajo él; el Decreto Ley 1278, a quienes ingresaron desde 2002."],
  },
  "decreto-915-2016": {
    points: [
      { label: "Ámbito", text: "Concursos para proveer cargos docentes y directivos en vacancia definitiva en entidades territoriales que atienden población mayoritaria; los etnoeducadores tienen normas especiales.", source: "Art. 2.4.1.1.1" },
      { label: "Principios", text: "Igualdad, oportunidad, publicidad, objetividad, imparcialidad, confiabilidad, transparencia, eficacia, eficiencia y economía.", source: "Art. 2.4.1.1.2" },
      { label: "Vacantes", text: "La CNSC pide el reporte de vacantes definitivas, certificado por el gobernador, el alcalde o el secretario de educación.", source: "Art. 2.4.1.1.4" },
      { label: "Convocatoria", text: "La adopta la CNSC: cargos, vacantes, requisitos, pruebas, puntajes mínimos, reclamaciones, listas y período de prueba.", source: "Art. 2.4.1.1.5" },
      { label: "Lista de elegibles", text: "Se ordena por puntaje final y está vigente dos años desde su firmeza.", source: "Art. 2.4.1.1.16" },
      { label: "Nombramiento", text: "Audiencia pública para escoger vacante; nombramiento en período de prueba dentro de los cinco días siguientes; cinco días hábiles para aceptar y diez para posesionarse (prórroga de hasta 45 días).", source: "Arts. 2.4.1.1.20 y 2.4.1.1.21" },
    ],
    groups: [{ title: "Las doce etapas del concurso", source: "Art. 2.4.1.1.3", ordered: true, items: [
      { name: "Vacantes definitivas" }, { name: "Convocatoria y divulgación" }, { name: "Inscripción y admitidos" },
      { name: "Prueba de aptitudes y competencias básicas, y psicotécnica" }, { name: "Resultados y reclamaciones" },
      { name: "Documentos y verificación de requisitos" }, { name: "Valoración de antecedentes y entrevista" },
      { name: "Resultados y reclamaciones" }, { name: "Consolidación de resultados" }, { name: "Lista de elegibles" },
      { name: "Nombramiento y período de prueba" }, { name: "Inscripción en el escalafón" },
    ] }],
    forExam: ["Los puntajes mínimos vigentes de la prueba de aptitudes los fijó el Decreto 2038 de 2016 (60 docentes, 70 directivos)."],
  },
  "resolucion-3842-2022": {
    points: [
      { label: "Qué adopta", text: "El Manual de Funciones, Requisitos y Competencias de directivos docentes, docentes de aula y docentes orientadores, en su Anexo Técnico I.", source: "Art. 1" },
      { label: "Quién lo aplica", text: "La CNSC, para verificar requisitos y diseñar las pruebas de los concursos; las entidades territoriales, para nombramientos, encargos, provisionalidades, evaluación y reubicación.", source: "Art. 2" },
      { label: "Qué deroga", text: "Las Resoluciones 09317 y 15683 de 2016 y 0253 de 2019.", source: "Art. 3" },
      { label: "Actualización", text: "En junio de 2026 el MEN anunció su revisión para el nuevo concurso y publicó proyectos de modificación.", source: "MEN, 2026" },
    ],
    forExam: ["Los títulos habilitantes de cada cargo y área están en el Anexo Técnico; verifícalos antes de inscribirte."],
  },
  "ley-1952-2019": {
    points: [
      { label: "Destinatarios", text: "Servidores públicos, aun retirados del servicio, y particulares que ejercen funciones públicas.", source: "Art. 25" },
      { label: "Faltas", text: "Gravísimas (taxativas en la ley), graves y leves.", source: "Arts. 46 y 47" },
      { label: "Sanciones", text: "Destitución e inhabilidad general, suspensión, multa y amonestación escrita, según la falta y la culpabilidad.", source: "Arts. 48 y 49" },
      { label: "Deberes y prohibiciones", text: "Dedicar todo el tiempo de la jornada a las funciones; no abandonar el cargo sin justificación.", source: "Art. 38, num. 12; art. 39, num. 9" },
      { label: "Garantías", text: "Quien instruye no puede ser quien juzga.", source: "Art. 12" },
      { label: "Prescripción", text: "La acción disciplinaria prescribe en cinco años.", source: "Art. 33" },
    ],
    forExam: ["Clasificar una conducta y relacionarla con la sanción y los criterios de graduación (art. 50)."],
  },
  "decreto-1075-2015": {
    points: [
      { label: "Qué es", text: "Decreto Único Reglamentario: compila y racionaliza los reglamentos del sector educación en un solo instrumento.", source: "Considerandos" },
      { label: "Libro 1", text: "Estructura del sector educativo; no tiene naturaleza reglamentaria.", source: "Libro 1" },
      { label: "Libro 2", text: "Régimen reglamentario: la Parte 3 trata el servicio educativo (por ejemplo, PAE y grupos étnicos), la Parte 4 los docentes y la Parte 5 la educación superior.", source: "Libro 2" },
      { label: "Libro 3", text: "Disposiciones finales.", source: "Libro 3" },
      { label: "Numeración", text: "Cada artículo indica libro, parte, título, capítulo y sección: 2.4.1.1.3 es Libro 2, Parte 4, Título 1, Capítulo 1.", source: "Estructura del decreto" },
    ],
    groups: [{ title: "Decretos compilados con ficha en EDUCALEX", source: "Notas de compilación", items: [
      { name: "Decreto 804 de 1995", text: "Sección 2.3.3.5.4 (grupos étnicos)" },
      { name: "Decreto 915 de 2016", text: "Capítulo 2.4.1.1 (concurso docente)" },
      { name: "Decreto 2105 de 2017", text: "Sección 2.3.3.6.1 (Jornada Única)" },
      { name: "Decreto 277 de 2025", text: "Título 2.4.3 (jornada y asignación académica)" },
    ] }],
    forExam: ["Citar el artículo del Decreto 1075 junto al decreto original que compila."],
  },
  "normativa-ingreso-ascenso": {
    points: [
      { label: "Ingreso", text: "Concurso de méritos de la CNSC según el Decreto Ley 1278 de 2002 y el Decreto 915 de 2016 (compilado en el Decreto 1075 de 2015).", source: "Fichas 1278 y 915" },
      { label: "Pruebas", text: "La de aptitudes y competencias básicas es la única eliminatoria: 60 para docentes y 70 para directivos.", source: "Decreto 2038 de 2016" },
      { label: "Ascenso y reubicación", text: "Evaluación de competencias con más del 80 %, en orden de puntaje y según presupuesto.", source: "Decreto Ley 1278, arts. 35 y 36" },
      { label: "Proceso actual", text: "Evaluación diagnóstica formativa y voluntaria de la Resolución MEN 018987 de 2025.", source: "Ficha 018987" },
    ],
    forExam: ["No confundir el concurso de ingreso (CNSC) con la evaluación de ascenso (MEN)."],
  },
  "reglamentacion-complementaria": {
    points: [
      { label: "Dónde está", text: "La mayor parte de la reglamentación del sector está compilada en el Decreto 1075 de 2015.", source: "Decreto 1075 de 2015" },
      { label: "Decretos compilados", text: "1860 de 1994, 1290 de 2009, 1421 de 2017, 1965 de 2013, 804 de 1995 y 915 de 2016, entre otros; cada uno tiene ficha propia.", source: "Fichas EDUCALEX" },
    ],
    forExam: ["Verificar el número del artículo compilado y sus modificaciones antes de citarlo."],
  },
  "orientaciones-inclusion": {
    points: [
      { label: "Qué es", text: "Documento del MEN con orientaciones técnicas, administrativas y pedagógicas para atender a estudiantes con discapacidad.", source: "MEN (2017)" },
      { label: "Contenido", text: "Fundamentos normativos, esquema de atención, caracterización, ajustes razonables y apoyos.", source: "MEN (2017)" },
      { label: "Marco", text: "Desarrolla el Decreto 1421 de 2017 (DUA, ajustes razonables y PIAR).", source: "Decreto 1421 de 2017" },
    ],
    forExam: ["Los ajustes no dependen de un diagnóstico clínico; responden a las barreras del contexto."],
  },
  "convocatorias-docentes-2026": {
    points: [
      { label: "Qué es", text: "Procesos de Selección 2917 a 3006 de 2026 de la CNSC para docentes y directivos docentes.", source: "CNSC" },
      { label: "Vacantes", text: "31.211 en total; 2.259 reservadas para personas con discapacidad (corte del 1 de diciembre de 2026).", source: "CNSC" },
      { label: "Inscripciones", text: "Vacantes reservadas: del 23 de noviembre de 2026 al 15 de enero de 2027. Población general: febrero de 2027, según el cronograma preliminar.", source: "Resolución CNSC 11673 de 2026" },
    ],
    forExam: ["Las reglas obligatorias de cada proceso están en su acuerdo de convocatoria."],
  },
  "men-concurso-2026": {
    points: [
      { label: "Tres frentes", text: "Prueba de aptitudes y competencias básicas, valoración de antecedentes (con arraigo territorial) y protocolo de entrevista.", source: "MEN, 19 jun. 2026" },
      { label: "Entrevista", text: "Competencias comportamentales, vocación de servicio y liderazgo pedagógico.", source: "MEN, 19 jun. 2026" },
      { label: "Manual de funciones", text: "El MEN anunció su actualización.", source: "MEN, 19 jun. 2026" },
      { label: "Vacantes", text: "El 17 de julio de 2026 se cerró la planeación con 26.741 vacantes.", source: "MEN, 17 jul. 2026" },
    ],
    forExam: ["Los comunicados orientan, pero no sustituyen los acuerdos de convocatoria."],
  },
  "educacion-emocional": {
    points: [
      { label: "Objeto", text: "El MEN garantiza que el componente socioemocional se incorpore a los PEI, de forma transversal al currículo, respetando la libertad de cultos.", source: "Art. 1" },
      { label: "Derecho", text: "Educación integral con competencias socioemocionales, implementada de forma gradual y con las familias.", source: "Art. 2" },
      { label: "Seis competencias", text: "Consciencia, autonomía y regulación emocional; habilidades sociales; habilidades para la vida y el bienestar; autocuidado y prevención en salud mental.", source: "Art. 5, par. 5" },
      { label: "Rutas", text: "Identificar necesidades, seguimiento a casos, manejo de crisis y primeros auxilios psicológicos, remisión y prevención del ciberacoso.", source: "Art. 7" },
      { label: "Reglamentación", text: "El MEN debía reglamentarla en los seis meses siguientes a su promulgación (23 de julio de 2025).", source: "Art. 8" },
    ],
    forExam: ["Relacionar la Ley 2491 con la Ley 2383 de 2024 y con la Ruta de Atención Integral de la Ley 1620."],
  },
  etnoeducacion: {
    points: [
      { label: "Definición", text: "La educación para grupos étnicos es parte del servicio público y se construye colectivamente para sostener su proyecto de vida, cultura y lengua.", source: "Art. 1" },
      { label: "Selección de docentes", text: "Se concierta con las autoridades de las comunidades; se prefieren miembros de la comunidad y bilingües donde hay lengua propia.", source: "Arts. 10 y 11" },
      { label: "Excepción", text: "Los docentes indígenas pueden nombrarse sin título de licenciado o normalista y sin concurso.", source: "Art. 12" },
      { label: "Currículo propio", text: "Basado en territorio, autonomía, lengua, cosmovisión, historia e identidad, construido con la comunidad.", source: "Arts. 14 y 15" },
      { label: "Calendario y convivencia", text: "El calendario sigue los ciclos locales; el gobierno escolar y el manual consideran las costumbres de la comunidad.", source: "Arts. 17 y 18" },
    ],
    groups: [{ title: "Ocho principios de la etnoeducación", source: "Art. 2", items: [
      { name: "Integralidad" }, { name: "Diversidad lingüística" }, { name: "Autonomía" }, { name: "Participación comunitaria" },
      { name: "Interculturalidad" }, { name: "Flexibilidad" }, { name: "Progresividad" }, { name: "Solidaridad" },
    ] }],
    forExam: ["En territorios étnicos, el currículo, el calendario y la selección de docentes se conciertan con las autoridades propias."],
  },
  "guia-34-actualizacion-2026": {
    points: [
      { label: "Qué es", text: "Ruta de Mejoramiento Institucional para una Educación de Calidad: actualización de la Guía 34 publicada en 2026.", source: "MEN, jul.–ago. 2026" },
      { label: "Más sencilla", text: "Pasa de 19 procesos a 15 y de 93 componentes a 45.", source: "MEN, 6 ago. 2026" },
      { label: "Propósito", text: "La formación integral articula toda la gestión institucional, no solo los resultados académicos.", source: "MEN, 2026" },
      { label: "Ejes", text: "Liderazgo distribuido, evaluación formativa, educación inclusiva e intercultural, bienestar y participación de familias y comunidades.", source: "MEN, 2026" },
      { label: "Quiénes la usan", text: "Establecimientos educativos oficiales, con énfasis en directivos y docentes.", source: "MEN, 2026" },
    ],
    forExam: ["Autoevaluación, plan de mejoramiento y seguimiento forman un proceso continuo."],
  },
  "evaluacion-institucional": {
    points: [
      { label: "Obligación", text: "Cada institución hace una evaluación institucional anual.", source: "Ley 115, art. 84" },
      { label: "Cómo", text: "Autoevaluación por áreas de gestión, según la Ruta de Mejoramiento Institucional.", source: "Guía 34" },
      { label: "Para qué", text: "Sus resultados alimentan el Plan de Mejoramiento Institucional (PMI).", source: "Guía 34" },
      { label: "No confundir", text: "Es distinta del SIEE, que evalúa a los estudiantes.", source: "Decreto 1290 de 2009" },
    ],
    forExam: ["Distinguir evaluación institucional (de la institución) y SIEE (de los estudiantes)."],
  },
  "plan-decenal-2026-2035": {
    points: [
      { label: "Qué es", text: "IV Plan Nacional Decenal de Educación «Por el Derecho a la Educación», presentado el 17 de julio de 2026.", source: "MEN, 17 jul. 2026" },
      { label: "Cómo se construyó", text: "Más de un año de diálogo en los 32 departamentos, con más de 5.000 establecimientos y 95 secretarías; acompañó la Universidad Pedagógica Nacional.", source: "MEN, 17 jul. 2026" },
      { label: "Estructura", text: "Tres ejes estratégicos, seis enfoques transversales y 20 rutas.", source: "MEN, 17 jul. 2026" },
      { label: "Diversidad", text: "Capítulo para pueblos negros, afrocolombianos, raizales y palenqueros, y reconocimiento del SEIP indígena.", source: "MEN, 17 jul. 2026" },
    ],
    groups: [
      { title: "Tres ejes estratégicos", source: "MEN, 2026", items: [
        { name: "Garantía plena del derecho a la educación" }, { name: "Conocimiento público para la transformación social" }, { name: "Financiamiento de la educación pública" },
      ] },
      { title: "Seis enfoques transversales", source: "MEN, 2026", items: [
        { name: "Educación como derecho" }, { name: "Prioridad a quienes enfrentan más barreras" }, { name: "Territorios que construyen conocimiento" },
        { name: "Diversidades e igualdad de género" }, { name: "Educación para la paz" }, { name: "Cuidado del planeta" },
      ] },
    ],
    forExam: ["El plan decenal lo ordena la Ley 115 de 1994; orienta políticas, pero no reemplaza leyes ni decretos."],
  },
  "educacion-integral": {
    points: [
      { label: "Qué es", text: "Estrategia del MEN para resignificar la jornada escolar con centros de interés.", source: "MEN" },
      { label: "Centros de interés", text: "Artes, cultura, deporte y ciencia.", source: "MEN" },
      { label: "Educación CRESE", text: "Ciudadana, para la reconciliación, antirracista, socioemocional y para el cambio climático.", source: "MEN" },
      { label: "Carácter", text: "Es una estrategia de política, no una norma; sus programas pueden cambiar.", source: "MEN" },
    ],
    forExam: ["Relacionarla con el CONPES 4188 de 2026 y los Lineamientos para la formación integral."],
  },
  "educacion-rural": {
    points: [
      { label: "Origen", text: "Compromiso del punto 1.3.2.2 del Acuerdo Final de Paz.", source: "MEN" },
      { label: "Adopción", text: "Resolución MEN 21598 del 17 de noviembre de 2021.", source: "MEN" },
      { label: "Horizonte", text: "Compromete a este y a los próximos gobiernos hasta 2031.", source: "MEN" },
      { label: "Propósito", text: "Cobertura, calidad y permanencia en la educación rural, desde la primera infancia.", source: "MEN" },
      { label: "Seguimiento", text: "Las entidades reportan estrategias, indicadores y recursos en los sistemas que disponga el MEN.", source: "MEN, cierre técnico (dic. 2020)" },
    ],
    forExam: ["Relacionar el PEER con los modelos educativos flexibles y los municipios PDET."],
  },
  steam: {
    points: [
      { label: "Qué es", text: "Estrategia de innovación educativa y formación integral del MEN, con UNIMINUTO; no es una norma.", source: "MEN" },
      { label: "Ediciones", text: "La primera fue en 2025; la segunda, en 2026, sobre «Agua, Aire y Energía mediados con Inteligencia Artificial».", source: "MEN, 2026" },
      { label: "Final 2026", text: "Cartagena, del 18 al 20 de noviembre, con 300 estudiantes.", source: "MEN, 20 nov. 2026" },
      { label: "Currículo", text: "No hay una norma nacional que imponga un currículo STEAM obligatorio.", source: "Ficha EDUCALEX" },
    ],
    forExam: ["STEM+ integra ciencias, tecnología, ingeniería y matemáticas con otras áreas en proyectos."],
  },
  "lineamientos-ciudadana-socioemocional": {
    points: [
      { label: "Qué es", text: "Referente curricular del MEN para preescolar, básica y media; segunda versión, junio de 2026.", source: "MEN, 2026" },
      { label: "Estructura", text: "Contextos y desafíos, marco conceptual, organización curricular y evaluación para el aprendizaje.", source: "Caps. 1 a 4" },
      { label: "Modelo concéntrico", text: "Yo conmigo mismo, yo con los otros, yo con la sociedad y yo con el mundo.", source: "Secc. 2.6" },
      { label: "Tres ejes pedagógicos", text: "Intencionalidad curricular explícita (incluida la Cátedra de Educación Emocional), pedagogías activas y evaluación formativa.", source: "Secc. 2.2.2" },
      { label: "Qué no es", text: "No es una asignatura nueva ni un conjunto de actividades aisladas; respeta la autonomía de cada colegio.", source: "Secc. 1.1" },
    ],
    groups: [
      { title: "Siete competencias ciudadanas", source: "Secc. 2.7.1", items: [
        { name: "Convivencia pacífica y reconciliación" }, { name: "Justicia social y equidad" }, { name: "Participación democrática" }, { name: "Competencia histórica" },
        { name: "Reconocimiento de la diversidad" }, { name: "Sostenibilidad y cuidado ambiental" }, { name: "Ciudadanía digital y mediática" },
      ] },
      { title: "Siete competencias socioemocionales", source: "Secc. 2.7.2", items: [
        { name: "Conciencia emocional" }, { name: "Regulación emocional" }, { name: "Decisiones responsables y éticas" }, { name: "Empatía y reconocimiento del otro" },
        { name: "Relación y resolución pacífica de conflictos" }, { name: "Emociones políticas en acción ciudadana" }, { name: "Resiliencia comunitaria para la paz" },
      ] },
      { title: "Progresión por niveles", source: "Secc. 3.2.1", ordered: true, items: [
        { name: "Exploración", text: "Preescolar" }, { name: "Comprensión y participación", text: "Básica primaria" },
        { name: "Análisis y corresponsabilidad", text: "Básica secundaria" }, { name: "Acción y liderazgo", text: "Media" },
      ] },
    ],
    forExam: ["Relacionarlo con las Leyes 2383 de 2024 y 2491 de 2025, y con la Ley 1620 de 2013.", "Evaluar para el aprendizaje: autoevaluación, coevaluación y evidencias auténticas."],
  },
};

/** Cómo se aplica cada norma en la institución: pasos concretos, con su fuente. */
export const docApply: Record<string, ApplyStep[]> = {
  "constitucion-1991": [
    { name: "Garantiza el derecho", text: "Toda decisión escolar parte de que la educación es un derecho y un servicio público.", source: "Art. 67" },
    { name: "Prioriza a los estudiantes", text: "Si hay conflicto de intereses, prevalecen los derechos de niñas, niños y adolescentes.", source: "Art. 44" },
    { name: "Ingresa por mérito", text: "Los cargos docentes se proveen por concurso; la idoneidad ética y pedagógica es exigible.", source: "Arts. 68 y 125" },
    { name: "Protege derechos", text: "Ante la vulneración de un derecho fundamental procede la acción de tutela.", source: "Art. 86" },
  ],
  "decreto-1278-2002": [
    { name: "Ingreso", text: "Concurso de méritos y nombramiento en período de prueba.", source: "Arts. 8 y 12" },
    { name: "Período de prueba", text: "Con 60 % o más en su evaluación, el docente se inscribe en el escalafón.", source: "Art. 31" },
    { name: "Desempeño anual", text: "El rector o director rural evalúa cada año a docentes y coordinadores.", source: "Art. 32" },
    { name: "Ascenso o reubicación", text: "Evaluación de competencias con más del 80 % y según disponibilidad presupuestal.", source: "Arts. 35 y 36" },
  ],
  "decreto-2277-1979": [
    { name: "Identifica el régimen", text: "Confirma si el educador se vinculó bajo este estatuto o bajo el Decreto Ley 1278.", source: "Arts. 1 a 4" },
    { name: "Ascenso en el escalafón", text: "Se asciende por grados según título, capacitación y experiencia.", source: "Arts. 8 a 10" },
    { name: "Estabilidad", text: "Antes de suspender o destituir, debe haber suspensión o exclusión del escalafón.", source: "Art. 28" },
    { name: "Situaciones administrativas", text: "Servicio activo, licencia, permiso, comisión o encargo, vacaciones, suspensión y retiro.", source: "Art. 59" },
  ],
  "normativa-ingreso-ascenso": [
    { name: "Elige el proceso", text: "Ingreso (concurso CNSC) o ascenso y reubicación (evaluación del MEN).", source: "Fichas 915 y 018987" },
    { name: "Revisa requisitos", text: "Títulos habilitantes del Manual de Funciones o requisitos de participación del art. 7.", source: "Resolución 3842 de 2022; Resolución 018987, art. 7" },
    { name: "Prepara las pruebas", text: "Aptitudes y psicotécnica en el ingreso; prueba pedagógica en el ascenso.", source: "Decreto 2038 de 2016; Resolución 018987, art. 10" },
    { name: "Sigue el acto del proceso", text: "Acuerdo de convocatoria o resolución anual: fechas, ponderaciones y reclamaciones.", source: "CNSC y MEN" },
  ],
  "decreto-915-2016": [
    { name: "Reporte de vacantes", text: "La entidad territorial certifica sus vacantes definitivas a la CNSC.", source: "Art. 2.4.1.1.4" },
    { name: "Convocatoria e inscripción", text: "La CNSC convoca; el aspirante se inscribe y verifica los requisitos del cargo.", source: "Arts. 2.4.1.1.3 y 2.4.1.1.5" },
    { name: "Pruebas y lista", text: "Pruebas, antecedentes y entrevista; con el puntaje final se forma la lista de elegibles.", source: "Arts. 2.4.1.1.11, 2.4.1.1.14 y 2.4.1.1.16" },
    { name: "Escoge vacante", text: "En audiencia pública, por orden de puntaje.", source: "Art. 2.4.1.1.20" },
    { name: "Período de prueba y escalafón", text: "Evaluación por el rector o director rural; si se supera, inscripción en el nivel A del grado.", source: "Arts. 2.4.1.1.21 y 2.4.1.1.23" },
  ],
  "decreto-2038-2016": [
    { name: "Supera la eliminatoria", text: "Prueba de aptitudes y competencias básicas: 60/100 docentes, 70/100 directivos.", source: "Art. 2.4.1.1.11" },
    { name: "Suma en la psicotécnica", text: "Es clasificatoria: aporta puntaje, no elimina.", source: "Art. 2.4.1.1.11" },
    { name: "Confirma ponderaciones", text: "El acuerdo de cada convocatoria fija el peso de cada prueba.", source: "Acuerdo de convocatoria" },
  ],
  "resolucion-3842-2022": [
    { name: "Antes de inscribirte", text: "Verifica que tu título esté entre los habilitantes del cargo y área.", source: "Art. 2, num. 1" },
    { name: "Nombramientos y encargos", text: "La entidad territorial lo usa para período de prueba, encargos y provisionalidades.", source: "Art. 2, num. 2" },
    { name: "Evaluación", text: "Rectores y directores rurales fijan con él los objetivos de evaluación de su equipo.", source: "Art. 2, num. 2, lits. d y e" },
    { name: "Reubicación", text: "También se aplica en la reubicación de docentes de carrera.", source: "Art. 2, num. 2, lit. f" },
  ],
  "resolucion-018987-2025": [
    { name: "Verifica requisitos", text: "Escalafón con derechos de carrera, tres años de servicio y 60 % en las dos últimas evaluaciones.", source: "Art. 7" },
    { name: "Inscríbete y autoevalúate", text: "La autoevaluación vale de 0 a 5 puntos.", source: "Arts. 9 a 15" },
    { name: "Presenta la prueba pedagógica", text: "Escrita, de 0 a 45 puntos.", source: "Art. 10" },
    { name: "Suma los demás instrumentos", text: "Experiencia, zona de desempeño y movimientos en el escalafón completan el puntaje.", source: "Arts. 11 a 15" },
  ],
  "ley-1952-2019": [
    { name: "Cumple tus deberes", text: "Dedica toda la jornada a tus funciones, con diligencia y eficiencia.", source: "Art. 38, nums. 3 y 12" },
    { name: "Evita las prohibiciones", text: "No abandones el cargo ni demores los asuntos a tu cargo.", source: "Art. 39, nums. 7 y 9" },
    { name: "Cómo inicia un proceso", text: "De oficio, por información de un servidor o por queja; las anónimas solo con requisitos mínimos.", source: "Art. 86" },
    { name: "Debido proceso", text: "Un funcionario instruye y otro distinto juzga.", source: "Art. 12" },
    { name: "Sanción", text: "Según la clase de falta y la culpabilidad, con atenuantes y agravantes.", source: "Arts. 48 y 50" },
  ],
  "ley-115-1994": [
    { name: "Construye el PEI", text: "Con la comunidad, pertinente, concreto, factible y evaluable.", source: "Art. 73" },
    { name: "Organiza el plan de estudios", text: "Áreas obligatorias (mínimo 80 %) y asignaturas optativas por autonomía escolar.", source: "Arts. 23 y 77" },
    { name: "Adopta el manual de convivencia", text: "Padres y estudiantes lo aceptan al firmar la matrícula.", source: "Art. 87" },
    { name: "Conforma el gobierno escolar", text: "Rector, consejo directivo y consejo académico.", source: "Arts. 142 a 145" },
    { name: "Evalúa la institución", text: "Evaluación institucional cada año.", source: "Art. 84" },
  ],
  "ley-715-2001": [
    { name: "Dirige el PEI", text: "El rector dirige su preparación con la comunidad educativa.", source: "Art. 10" },
    { name: "Asigna y publica", text: "Distribuye la carga académica y publica cada semestre docentes, horarios y carga.", source: "Art. 10, nums. 10.15 y 10.17" },
    { name: "Administra recursos", text: "Maneja el Fondo de Servicios Educativos según su reglamentación.", source: "Art. 10, num. 10.16" },
    { name: "Mejora", text: "Formula planes de mejoramiento con base en la evaluación.", source: "Art. 10" },
  ],
  "decreto-1075-2015": [
    { name: "Ubica el tema", text: "Busca el libro, la parte y el título que corresponden (por ejemplo, la Parte 4 para docentes).", source: "Estructura del decreto" },
    { name: "Lee el artículo compilado", text: "Al final de cada artículo aparece el decreto de origen.", source: "Notas de compilación" },
    { name: "Revisa modificaciones", text: "Consulta las notas de vigencia en el Gestor Normativo antes de citar.", source: "Función Pública" },
  ],
  "reglamentacion-complementaria": [
    { name: "Identifica el decreto original", text: "Por ejemplo, Decreto 1290 para evaluación de estudiantes.", source: "Fichas EDUCALEX" },
    { name: "Ubica su compilación", text: "Busca el artículo equivalente en el Decreto 1075 de 2015.", source: "Decreto 1075 de 2015" },
    { name: "Verifica vigencia", text: "Revisa modificaciones posteriores antes de aplicarlo.", source: "Función Pública" },
  ],
  "decreto-1860-1994": [
    { name: "Elabora el PEI", text: "Con los contenidos mínimos: principios, diagnóstico, plan de estudios, manual y gobierno escolar.", source: "Art. 14" },
    { name: "Adóptalo", text: "Lo adopta el consejo directivo, previa consulta al consejo académico.", source: "Art. 15" },
    { name: "Elige representantes", text: "Personero dentro de los 30 días siguientes al inicio de clases; un vocero por grado en el consejo de estudiantes.", source: "Arts. 28 y 29" },
    { name: "Haz sesionar al consejo directivo", text: "Lo preside el rector y se reúne una vez al mes.", source: "Art. 21" },
  ],
  "decreto-1290-2009": [
    { name: "Define el SIEE", text: "Criterios, escala, apoyos, informes y reclamaciones.", source: "Art. 4" },
    { name: "Socialízalo y apruébalo", text: "Con la comunidad; lo aprueba el consejo directivo y se incorpora al PEI.", source: "Art. 8" },
    { name: "Valora con la escala", text: "Cada escala institucional se equipara a Superior, Alto, Básico y Bajo.", source: "Art. 5" },
    { name: "Promueve", text: "Según el SIEE; promoción anticipada en el primer período.", source: "Arts. 6 y 7" },
    { name: "Atiende reclamaciones", text: "Por las instancias y los procedimientos definidos en el SIEE.", source: "Art. 4" },
  ],
  "decreto-1421-2017": [
    { name: "Caracteriza", text: "Valoración pedagógica al ingresar el estudiante.", source: "Decreto 1421, PIAR" },
    { name: "Planea con DUA", text: "Diseña desde el inicio para que todos accedan.", source: "Decreto 1421, definiciones" },
    { name: "Elabora el PIAR", text: "Docentes, docente de apoyo, familia y estudiante definen apoyos y ajustes razonables.", source: "Decreto 1421, PIAR" },
    { name: "Firma el acta de acuerdo", text: "Formaliza los compromisos de la institución y de la familia.", source: "Decreto 1421, PIAR" },
    { name: "Haz seguimiento", text: "El PIAR acompaña la historia escolar del estudiante.", source: "Decreto 1421, PIAR" },
  ],
  "orientaciones-inclusion": [
    { name: "Caracteriza", text: "Identifica barreras y apoyos que necesita el estudiante.", source: "MEN (2017)" },
    { name: "Ajusta", text: "Define los ajustes razonables y registra el PIAR.", source: "Decreto 1421 de 2017" },
    { name: "Acompaña", text: "Docente de apoyo, docentes de aula y familia trabajan juntos.", source: "MEN (2017)" },
  ],
  "ley-1098-2006": [
    { name: "Decide por el interés superior", text: "Satisface integral y simultáneamente los derechos del estudiante.", source: "Art. 8" },
    { name: "Involucra a la familia", text: "Familia, sociedad y Estado son corresponsables.", source: "Art. 10" },
    { name: "Protege y reporta", text: "Previene y reporta maltrato y acoso a las autoridades competentes.", source: "Arts. 42 a 44" },
    { name: "Corrige sin dañar", text: "Ninguna sanción afecta la dignidad o la integridad del estudiante.", source: "Art. 45" },
  ],
  "ley-1620-2013": [
    { name: "Conforma el comité", text: "Comité escolar de convivencia presidido por el rector.", source: "Arts. 12 y 13" },
    { name: "Ajusta el manual", text: "Incorpora las situaciones y protocolos de la Ruta.", source: "Art. 21" },
    { name: "Aplica la Ruta", text: "Promoción, prevención, atención y seguimiento.", source: "Arts. 29 y 30" },
    { name: "Reporta", text: "Registra los casos en el Sistema de Información Unificado de Convivencia Escolar.", source: "Art. 28" },
  ],
  "decreto-1965-2013": [
    { name: "Clasifica la situación", text: "Tipo I, II o III según los hechos.", source: "Art. 40" },
    { name: "Aplica el protocolo", text: "Mediación (I), atención y restauración (II) o aviso inmediato a la Policía (III).", source: "Arts. 42 a 44" },
    { name: "Convoca al comité", text: "Sesiona al menos cada dos meses y deja actas con confidencialidad.", source: "Arts. 23 a 25" },
    { name: "Activa autoridades", text: "Sin defensor de familia, actúa el comisario o el inspector de policía.", source: "Art. 45" },
  ],
  "convocatorias-docentes-2026": [
    { name: "Lee el acuerdo", text: "Busca el de tu entidad territorial en el micrositio de la CNSC.", source: "CNSC" },
    { name: "Verifica requisitos", text: "Título habilitante según el Manual de Funciones.", source: "Resolución 3842 de 2022" },
    { name: "Inscríbete en SIMO", text: "En las fechas del cronograma oficial.", source: "CNSC" },
    { name: "Presenta pruebas y reclama", text: "Dentro de los plazos de cada etapa.", source: "Decreto 915 de 2016, art. 2.4.1.1.3" },
  ],
  "men-concurso-2026": [
    { name: "Úsalo como contexto", text: "Indica los frentes que el MEN prepara con la CNSC.", source: "MEN, 2026" },
    { name: "Confirma en la CNSC", text: "Las reglas obligatorias están en los acuerdos de convocatoria.", source: "CNSC" },
  ],
  "ley-1804-2016": [
    { name: "Atención integral", text: "Coordina con salud, nutrición y protección acciones pertinentes y oportunas.", source: "Art. 4" },
    { name: "Educación inicial", text: "Planea con juego, arte, literatura y exploración del medio.", source: "Art. 5" },
    { name: "Articula", text: "La CIPI coordina la política en el territorio.", source: "Arts. 10 y 11" },
  ],
  "decreto-2105-2017": [
    { name: "Solicita el reconocimiento", text: "La entidad territorial reconoce la Jornada Única al colegio que cumple las condiciones.", source: "Art. 2.3.3.6.1.4" },
    { name: "Organiza el tiempo", text: "Preescolar 25 h, primaria 30, secundaria y media 35 por semana.", source: "Art. 2.3.3.6.1.6" },
    { name: "Usa el tiempo con sentido", text: "Áreas obligatorias, derechos humanos, deporte, arte, cultura y ambiente.", source: "Art. 2.3.3.6.1.5" },
  ],
  "decreto-277-2025": [
    { name: "Arma el horario", text: "Respeta los mínimos semanales de la jornada escolar por nivel.", source: "Art. 2.4.3.1.2" },
    { name: "Protege las áreas obligatorias", text: "Al menos el 80 % de las horas.", source: "Art. 2.4.3.1.2" },
    { name: "Asigna la carga", text: "Preescolar 20 h, primaria 25, secundaria y media 22 de asignación académica.", source: "Art. 2.4.3.2.1" },
    { name: "Cumple la jornada laboral", text: "Ocho horas: seis en el establecimiento y dos fuera.", source: "Art. 2.4.3.3.3" },
  ],
  "educacion-emocional": [
    { name: "Incorpóralo al PEI", text: "El componente socioemocional, transversal al currículo.", source: "Art. 1" },
    { name: "Forma al equipo", text: "Espacios de formación para docentes, orientadores y familias.", source: "Arts. 4 y 6" },
    { name: "Ten un programa", text: "Programa de educación emocional con participación de las familias.", source: "Art. 6" },
    { name: "Activa rutas", text: "Identifica necesidades, haz seguimiento y remite cuando sea necesario.", source: "Art. 7" },
    { name: "Reporta", text: "Las instituciones informan avances y dificultades cada semestre.", source: "Art. 5, par. 2" },
  ],
  etnoeducacion: [
    { name: "Concierta", text: "Con las autoridades de la comunidad: docentes, currículo y materiales.", source: "Arts. 10 y 20" },
    { name: "Construye el currículo propio", text: "Desde la lengua, el territorio y la cosmovisión.", source: "Arts. 14 y 15" },
    { name: "Ajusta el calendario", text: "A los ciclos productivos y ecológicos, cumpliendo la intensidad mínima.", source: "Art. 17" },
    { name: "Adapta la convivencia", text: "El manual y el gobierno escolar consideran las costumbres de la comunidad.", source: "Art. 18" },
  ],
  "guia-31": [
    { name: "Pacta contribuciones", text: "Evaluador y evaluado acuerdan las contribuciones individuales al iniciar el año.", source: "Guía 31, anexo 5" },
    { name: "Recoge evidencias", text: "Durante todo el año, de forma continua y sistemática.", source: "Guía 31" },
    { name: "Valora y retroalimenta", text: "Al final se valora el desempeño con base en las evidencias.", source: "Guía 31" },
    { name: "Plan de desarrollo", text: "Los resultados orientan el plan de desarrollo personal y profesional.", source: "Guía 31" },
  ],
  "guia-34": [
    { name: "Autoevalúa", text: "Revisa cada área de gestión con la comunidad educativa.", source: "Guía 34" },
    { name: "Formula el PMI", text: "Define metas, acciones, responsables y recursos.", source: "Guía 34" },
    { name: "Haz seguimiento", text: "Verifica avances y ajusta el plan de forma permanente.", source: "Guía 34" },
  ],
  "guia-34-actualizacion-2026": [
    { name: "Autoevalúa", text: "Con los 15 procesos y 45 componentes actualizados.", source: "MEN, 2026" },
    { name: "Prioriza la formación integral", text: "Que oriente las metas del plan, junto al bienestar y la inclusión.", source: "MEN, 2026" },
    { name: "Construye el PMI", text: "Con liderazgo distribuido y participación de familias.", source: "MEN, 2026" },
    { name: "Sigue y ajusta", text: "Autoevaluación, plan y seguimiento como proceso continuo.", source: "MEN, 2026" },
  ],
  pei: [
    { name: "Diagnostica", text: "Necesidades de los estudiantes, la comunidad y la región.", source: "Ley 115, art. 73" },
    { name: "Constrúyelo con la comunidad", text: "Bajo la dirección del rector.", source: "Ley 715, art. 10" },
    { name: "Adóptalo", text: "Consejo directivo, previa consulta al consejo académico.", source: "Decreto 1860, art. 15" },
    { name: "Llévalo al aula", text: "Los docentes lo ponen en práctica y proponen mejoras.", source: "Ley 115, art. 104" },
    { name: "Evalúa cada año", text: "Con la evaluación institucional anual.", source: "Ley 115, art. 84" },
  ],
  "gobierno-escolar": [
    { name: "Elige representantes", text: "Para períodos anuales, al inicio del año escolar.", source: "Decreto 1860, art. 20" },
    { name: "Instala el consejo directivo", text: "Adopta el manual de convivencia y los criterios de cupos.", source: "Ley 115, art. 144" },
    { name: "Instala el consejo académico", text: "Organiza el plan de estudios y participa en la evaluación institucional.", source: "Ley 115, art. 145" },
    { name: "Diferencia instancias", text: "Personero y consejo de padres participan, pero no son órganos del gobierno escolar.", source: "Decreto 1860" },
  ],
  "evaluacion-institucional": [
    { name: "Autoevalúa", text: "Por áreas de gestión, con evidencias.", source: "Guía 34" },
    { name: "Analiza", text: "Identifica fortalezas y oportunidades de mejora.", source: "Guía 34" },
    { name: "Formula el PMI", text: "Con metas a partir de los resultados.", source: "Guía 34" },
    { name: "Repite cada año", text: "La evaluación institucional es anual.", source: "Ley 115, art. 84" },
  ],
  "plan-decenal-2026-2035": [
    { name: "Conócelo", text: "Está en etapa de socialización en todo el país.", source: "MEN, 2026" },
    { name: "Relaciónalo con tu PEI", text: "Ubica tus proyectos en sus ejes, enfoques y rutas.", source: "MEN, 2026" },
    { name: "Participa", text: "La ciudadanía ejerce seguimiento y control de su cumplimiento.", source: "MEN, 2026" },
  ],
  "educacion-integral": [
    { name: "Diseña centros de interés", text: "En artes, cultura, deporte o ciencia, según el contexto.", source: "MEN" },
    { name: "Integra CRESE", text: "Ciudadanía, reconciliación, antirracismo, socioemocional y clima.", source: "MEN" },
    { name: "Articúlalo al PEI", text: "Como parte de la jornada, no como actividad aislada.", source: "MEN" },
  ],
  "ley-2383-2024": [
    { name: "Transversaliza", text: "La educación socioemocional en todos los niveles.", source: "Art. 1" },
    { name: "Trabaja en cuatro líneas", text: "Estudiantes, educadores, relaciones institucionales y escuela para familias.", source: "Art. 4" },
    { name: "Conéctala con la convivencia", text: "Con los numerales que adicionó al artículo 8 de la Ley 1620.", source: "Art. 7" },
  ],
  "conpes-4188-2026": [
    { name: "Identifica las líneas", text: "Centros de interés, PTAFI 3.0, formación docente, tiempo escolar y fortalecimiento institucional.", source: "MEN" },
    { name: "Vincula tu institución", text: "A los programas que la secretaría ofrezca en esas líneas.", source: "MEN" },
    { name: "Mide avances", text: "Las metas nacionales orientan el seguimiento: colegios, estudiantes y docentes.", source: "MEN" },
  ],
  "educacion-rural": [
    { name: "Planea en el territorio", text: "La entidad territorial define estrategias rurales del PEER.", source: "MEN" },
    { name: "Usa modelos flexibles", text: "Estrategias y modelos para sedes rurales y multigrado.", source: "MEN" },
    { name: "Reporta", text: "Estrategias, indicadores y recursos en los sistemas del MEN.", source: "MEN, dic. 2020" },
  ],
  "lineamientos-formacion-integral": [
    { name: "Indaga", text: "Diagnóstico formativo y territorial.", source: "Secc. 3.2" },
    { name: "Analiza", text: "Potencialidades y necesidades frente a las dimensiones del ser.", source: "Secc. 3.2" },
    { name: "Construye", text: "Ejes curriculares integradores con acción pedagógica y comunitaria.", source: "Secc. 3.2" },
    { name: "Valida e institucionaliza", text: "Con la comunidad, hasta que hagan parte de la cultura del colegio.", source: "Secc. 3.2 y 3.3" },
  ],
  "ley-2555-2025": [
    { name: "Mantén el área", text: "Educación artística sigue siendo obligatoria y fundamental.", source: "Ley 115, art. 23" },
    { name: "Llévala a otras áreas", text: "Proyectos interdisciplinarios e interculturales.", source: "ABC, MEN" },
    { name: "Prioriza", text: "Colegios oficiales, rurales, étnicos y de difícil acceso.", source: "ABC, MEN" },
  ],
  steam: [
    { name: "Plantea un reto", text: "Un problema real del territorio, resuelto en equipo.", source: "MEN, 2026" },
    { name: "Integra áreas", text: "Ciencias, tecnología, ingeniería y matemáticas con otras áreas.", source: "MEN" },
    { name: "Participa", text: "Revisa los términos de cada edición de las Olimpiadas STEM+.", source: "MEN, 2026" },
  ],
  "lineamientos-ciudadana-socioemocional": [
    { name: "Define fundamento y enfoque", text: "La visión de persona y sociedad, y el enfoque pedagógico del colegio.", source: "Secc. 3.2" },
    { name: "Diagnostica", text: "Prácticas reales de enseñanza, evaluación y convivencia, y su coherencia con las metas.", source: "Secc. 3.2" },
    { name: "Diseña en el PEI", text: "Progresión por niveles y metodologías activas: proyectos, retos, aprendizaje-servicio y gobierno escolar.", source: "Secc. 3.2 y 3.2.1" },
    { name: "Evalúa para aprender", text: "Autoevaluación, coevaluación, dilemas y evidencias de proyectos y mediación.", source: "Cap. 4" },
    { name: "Actualiza", text: "Ciclo continuo de diagnóstico, acción, análisis y ajuste.", source: "Secc. 3.2" },
  ],
};
const APPLY_ALIASES: Record<string, string> = { dua: "decreto-1421-2017", piar: "decreto-1421-2017", "protocolos-convivencia": "decreto-1965-2013", pmi: "guia-34" };
export const applyFor = (id: string): ApplyStep[] | undefined => docApply[id] ?? docApply[APPLY_ALIASES[id] ?? ""];
