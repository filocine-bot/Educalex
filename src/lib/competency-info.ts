import type { SimulationProfile } from "@/lib/simulation-types";
import { areaCarpetas, carpetasOf, outlineOf, type OutlineComponent } from "@/lib/public-bank-data";

/** Qué se practica en cada competencia, en una línea clara (infografía de cada área, 29 dic 2026). */
export const WHAT: Record<string, string> = {
  "Lectura crítica": "Comprender textos, reconocer la intención de quien escribe y evaluar argumentos.",
  "Razonamiento cuantitativo": "Interpretar tablas, porcentajes y promedios para tomar decisiones.",
  "Competencias blandas": "Liderazgo, ética, trabajo en equipo y ciudadanía en situaciones del colegio.",
  "Prueba psicotécnica": "Situaciones para elegir la actuación más pertinente.",
  // Matemáticas
  "Pensamiento numérico y sistemas numéricos": "Números, operaciones, fracciones y proporcionalidad.",
  "Pensamiento espacial y métrico": "Geometría, medidas, áreas y volúmenes.",
  "Pensamiento aleatorio y sistemas de datos": "Estadística, gráficas y probabilidad.",
  "Pensamiento variacional y sistemas algebraicos": "Patrones, funciones y ecuaciones.",
  // Lengua
  "Producción y comprensión textual": "Leer, interpretar y escribir textos con propósito.",
  "Lingüística": "Cómo funciona la lengua: sonidos, palabras, oraciones y sentidos.",
  "Otros sistemas simbólicos": "Imagen, cine, historieta, publicidad y medios.",
  "Literatura": "Obras, géneros y formación de lectores.",
  "Ética de la comunicación": "Diálogo, respeto y responsabilidad al comunicar.",
  // Naturales
  "Entorno vivo: procesos biológicos": "Seres vivos, célula, genética y ecosistemas.",
  "Entorno físico: procesos químicos": "Materia, mezclas, reacciones y propiedades.",
  "Entorno físico: procesos físicos": "Fuerza, movimiento, energía, ondas y electricidad.",
  "Ciencia, tecnología, sociedad e indagación": "Preguntar, experimentar y relacionar la ciencia con la vida.",
  // Inglés
  "Disciplinar · textos, avisos y datos": "Leer e interpretar textos, avisos y datos en inglés.",
  "Disciplinar · competencia comunicativa": "Gramática, vocabulario y uso del inglés según el contexto.",
  "Disciplinar · didáctica del inglés": "Cómo enseñar inglés: métodos, actividades y recursos.",
  "Competencias pedagógicas": "Planear, enseñar, evaluar e incluir en tu clase.",
  // Sociales
  "Pensamiento social": "Conceptos de historia, geografía y Constitución para explicar problemas sociales.",
  "Interpretación y análisis de perspectivas": "Comparar fuentes, posturas e intereses.",
  "Pensamiento reflexivo y sistémico": "Relacionar causas, dimensiones y consecuencias.",
  // Económicas y políticas
  "Economía": "Mercado, producción, dinero y problemas económicos.",
  "Política": "Estado, democracia, poder y participación.",
  "Investigación científica social": "Preguntas, métodos y datos para estudiar la sociedad.",
  // Filosofía
  "Conocimiento, ciencia y realidad": "Qué podemos conocer y cómo se construye la ciencia.",
  "Moral, ética y política": "Dilemas, justicia, libertad y vida en común.",
  "Estética": "La belleza, el arte y la sensibilidad.",
  "Lógica, argumentación y lenguaje": "Reconocer y construir buenos argumentos.",
  // Artística
  "Sensibilidad": "Percibir, sentir y expresar con los lenguajes del arte.",
  "Apreciación estética": "Comprender e interpretar obras y prácticas artísticas.",
  "Comunicación": "Crear, producir y presentar propuestas artísticas.",
  // Tecnología
  "Naturaleza y evolución de la tecnología": "Qué es la tecnología y cómo ha cambiado.",
  "Apropiación y uso de la tecnología": "Usar herramientas y sistemas de forma segura y con criterio.",
  "Solución de problemas con tecnología": "Diseñar, programar y mejorar soluciones.",
  "Tecnología, informática y sociedad": "Efectos sociales, ambientales y éticos de la tecnología.",
  // Ética
  "Conocimientos éticos y ciudadanos": "Derechos, normas y conceptos para convivir.",
  "Competencias cognitivas": "Analizar dilemas y ver distintos puntos de vista.",
  "Competencias emocionales": "Reconocer y manejar las emociones propias y ajenas.",
  "Competencias comunicativas": "Escuchar, dialogar y defender ideas con respeto.",
  "Competencias integradoras": "Resolver conflictos uniendo razón, emoción y diálogo.",
  // Religión
  "Lo religioso y el sentido": "Las preguntas por el sentido de la vida y la experiencia religiosa.",
  "Ecumenismo y diálogo interreligioso": "Respeto y diálogo entre creencias y convicciones.",
  "Lo disciplinar y sus mediaciones": "Enfoques y recursos para enseñar el área.",
  "Las culturas, los contextos y lo religioso": "Diversidad, territorio y expresiones religiosas.",
  // Educación física
  "Desarrollo motriz y habilidades": "Coordinación, equilibrio y habilidades según la edad.",
  "Condición física y salud": "Resistencia, fuerza, hábitos y cuidado del cuerpo.",
  "Iniciación deportiva y lúdica motriz": "Juego y deporte como aprendizaje.",
  "Competencia expresiva corporal": "Danza, ritmo y expresión con el cuerpo.",
  "Competencia axiológica corporal": "Respeto, cuidado y valores en la práctica corporal.",
  // Preescolar
  "Desarrollo infantil y pensamiento matemático": "Cómo crecen, exploran y piensan los niños.",
  "Actividades rectoras y lenguaje": "Juego, arte, literatura y exploración del medio.",
  "Currículo, planeación, evaluación e inclusión": "Planear, observar y acompañar a cada niño.",
  "Familia, transiciones, contexto y protección": "Trabajo con las familias, paso a primero y cuidado de la infancia.",
  // Primaria
  "Matemáticas": "Números, geometría, medidas y datos en primaria.",
  "Lengua castellana": "Aprender a leer, escribir y conversar.",
  "Ciencias naturales y tecnología": "Explorar, experimentar y comprender el entorno.",
  "Sociales, ciudadanía, inglés y artística": "Territorio, convivencia, inglés inicial y expresión.",
  // Orientador
  "Gestión académica: proyectos de orientación psicosocial": "Diseñar proyectos que responden a las necesidades del colegio.",
  "Gestión académica: saberes de orientación, prevención y convivencia": "Prevención, convivencia y desarrollo de los estudiantes.",
  "Gestión académica: atención a estudiantes y familias": "Acompañar casos, orientar y hacer seguimiento.",
  "Gestión académica: protocolos de atención integral": "Activar la ruta y los protocolos de la Ley 1620.",
  "Gestión administrativa: uso de recursos pedagógicos": "Organizar y aprovechar recursos para la orientación.",
  "Gestión administrativa: normatividad, rutas y participación": "Normas, comités y rutas del servicio de orientación.",
  "Gestión comunitaria: comunicación institucional": "Comunicar con claridad y reserva.",
  "Gestión comunitaria: interacción con la comunidad": "Trabajo con familias, entidades y comunidad.",
  // Enseñar, evaluar e incluir
  "Planeación y didáctica del área": "Planear y enseñar los contenidos según el grupo y el contexto.",
  "Evaluación formativa": "Evaluar para aprender y retroalimentar.",
  "Inclusión, ruralidad y convivencia en el aula": "Decisiones de aula que atienden la diversidad.",
  "Planeación de la práctica educativa": "Preparar clases con propósito y para tu contexto.",
  "Desarrollo de la práctica educativa": "Enseñar, incluir y manejar el ambiente del aula.",
  "Seguimiento y mejora de la práctica educativa": "Evaluar, retroalimentar y ajustar la enseñanza.",
  "Seguimiento y mejora de la práctica": "Evaluar, retroalimentar y ajustar la enseñanza.",
  "Prueba pedagógica de ascenso": "Casos de tu área con los criterios de la prueba de ascenso.",
  "Prueba pedagógica: 4 criterios": "Contexto, reflexión y planeación, praxis y ambiente en el aula.",
  "Carrera y proceso": "Escalafón, requisitos e instrumentos del proceso.",
  "Didáctica y currículo": "Planeación, estrategias de enseñanza y referentes curriculares.",
  "Evaluación y normatividad": "Evaluación de estudiantes y normas del servicio educativo.",
  // Directivos
  "Gestión directiva": "PEI, gobierno escolar, planeación y mejoramiento institucional.",
  "Gestión académica": "Currículo, evaluación, seguimiento y acompañamiento a docentes.",
  "Gestión administrativa y financiera": "Recursos, presupuesto, matrícula y personal.",
  "Gestión administrativa y talento humano": "Personal, matrícula y apoyo a lo pedagógico.",
  "Gestión comunitaria": "Familias, inclusión y relación con el entorno.",
  "Gestión comunitaria y convivencia": "Familias, convivencia y relación con el entorno.",
  "Liderazgo": "Orientar al equipo y tomar decisiones en momentos difíciles.",
  "Ética": "Actuar con integridad cuando hay presiones o intereses.",
  "Trabajo en equipo": "Construir acuerdos y sacar adelante metas comunes.",
  "Ciudadanía": "Participación, derechos y convivencia.",
  "Relaciones interpersonales y comunicación": "Escuchar, comunicar y cuidar las relaciones.",
  "Negociación y mediación": "Resolver conflictos con acuerdos justos.",
  "Compromiso social e institucional": "Responder al colegio y a la comunidad.",
  "Iniciativa": "Anticiparse y proponer soluciones.",
  "Orientación al logro": "Cumplir metas con calidad y perseverancia.",
  "Simulacro con tiempo": "40 preguntas cronometradas y tu resultado al final.",
};
export const cleanTitle = (t: string) => { const s = t.replace(/^(Disciplinar|Psicotécnica) · /, ""); return s.charAt(0).toUpperCase() + s.slice(1); };
export const whatOf = (t: string) => WHAT[t] ?? WHAT[cleanTitle(t)] ?? `Casos de ${cleanTitle(t).toLowerCase()} con su contexto.`;

/** Carpetas cuyo nombre no coincide con el de la pregunta gratuita de esa competencia. */
export const SAMPLE_ALIAS: Record<string, RegExp> = {
  "Disciplinar · competencia comunicativa": /componente (linguistico|pragmatico)/,
  "Actividades rectoras y lenguaje": /preescolar · (juego|literatura)/,
  "Currículo, planeación, evaluación e inclusión": /preescolar · (evaluacion|inclusion)/,
  "Familia, transiciones, contexto y protección": /preescolar · (proteccion|familia)/,
  "Desarrollo infantil y pensamiento matemático": /preescolar · pensamiento/,
  "Ciencias naturales y tecnología": /primaria · ciencias naturales/,
  "Sociales, ciudadanía, inglés y artística": /primaria · ciencias sociales/,
  "Gestión académica: proyectos de orientación psicosocial": /orientacion y proyectos/,
  "Gestión académica: atención a estudiantes y familias": /atencion, inclusion y rutas/,
  "Gestión académica: protocolos de atención integral": /atencion, inclusion y rutas/,
  "Gestión administrativa: normatividad, rutas y participación": /orientador · gestion administrativa/,
  "Gestión comunitaria: interacción con la comunidad": /orientador · gestion comunitaria/,
  "Didáctica y currículo": /didactica|planeacion|desarrollo de la practica/,
  "Evaluación y normatividad": /· evaluacion|ley 1620/,
  "Prueba pedagógica: 4 criterios": /^(reflexion y planeacion|praxis|contexto|ambiente)/,
};

export type StageItem = OutlineComponent;
export type Stage = { id: string; title: string; note: string; tone: "own" | "teach" | "general" | "psi" | "more"; items: StageItem[] };
const GENERAL = /^(Lectura crítica|Razonamiento cuantitativo|Competencias blandas|Prueba psicotécnica)/;
const TEACH = /^(?!Gestión).*(planeación|didáctica|evaluación|inclusión|de la práctica|competencias pedagógicas|prueba pedagógica)/i;

/** Etapas de la infografía: siempre primero lo propio del área o del cargo. */
export function stagesOf(profile: SimulationProfile, opts: { area?: OutlineComponent | undefined; cargo?: "director-rural" | undefined }): Stage[] {
  const comps = outlineOf(profile), out: Stage[] = [];
  const add = (s: Stage) => { if (s.items.length) out.push(s); };
  if (opts.area) {
    const cs = areaCarpetas(opts.area), loose = comps.filter(c => c.group !== "areas"), asc = profile === "ascenso-reubicacion";
    add({ id: "propio", tone: "own", title: opts.area.id === "orientador" ? "Lo propio de tu cargo" : `Lo propio de ${opts.area.title}`, note: "Las competencias que te distinguen. Empieza por aquí.", items: cs.filter(c => !GENERAL.test(c.title) && !TEACH.test(c.title)) });
    add({ id: "ensenar", tone: "teach", title: asc ? "Tu práctica pedagógica" : "Enseñar, evaluar e incluir", note: asc ? "El centro de la prueba de ascenso." : "Cómo llevas ese saber al aula.", items: [...(asc ? loose : []), ...cs.filter(c => TEACH.test(c.title))] });
    add({ id: "general", tone: "general", title: asc ? "Refuerzo general" : "Lo que se evalúa a todos", note: asc ? "Práctica de apoyo: la prueba de ascenso es pedagógica." : "Competencias comunes a todas las áreas.", items: cs.filter(c => GENERAL.test(c.title)) });
    if (!asc) add({ id: "mas", tone: "more", title: "Más práctica", note: "Otras preguntas para reforzar, en cualquier área.", items: loose });
    return out;
  }
  const by = (id: string) => { const c = comps.find(x => x.id === id); return c ? carpetasOf(c) ?? [c] : []; };
  const dr = opts.cargo ? by("director-rural") : [];
  const pick = (id: string, r: RegExp) => opts.cargo ? dr.filter(c => r.test(c.title)) : by(id);
  if (profile === "rector" || profile === "coordinador") {
    add({ id: "cargo", tone: "own", title: "Lo propio de tu cargo", note: "Las gestiones que vas a liderar. Empieza por aquí.", items: pick("cargo", /^Gestión/) });
    add({ id: "blandas", tone: "teach", title: "Competencias blandas", note: "Cómo actúas con tu equipo y tu comunidad.", items: pick("blandas", /^(Liderazgo|Ética|Trabajo en equipo|Ciudadanía)$/) });
    add({ id: "generales", tone: "general", title: "Componentes generales", note: "Leer con criterio y decidir con datos.", items: pick("generales", GENERAL) });
    add({ id: "psicotecnica", tone: "psi", title: "Prueba psicotécnica", note: "Situaciones para elegir la mejor actuación.", items: pick("comportamentales", /^Psicotécnica/) });
    return out;
  }
  add({ id: "general", tone: "general", title: "Práctica general", note: "Para todas las áreas.", items: comps.filter(c => c.group !== "areas") });
  return out;
}
