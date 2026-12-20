// SOLO SERVIDOR Y PRUEBAS: arma los componentes con todas las preguntas. El navegador usa exam-outline.
import { levelsFor } from "@/lib/game-engine";
import type { ExamComponent } from "@/lib/exam-labels";
export * from "@/lib/exam-labels";
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-bank";
import { rectorPropias2026 } from "@/lib/bank-v3/rector-propias-2026";
import { rectorBanco2026 } from "@/lib/bank-v3/rector-banco-2026";
import { RECTOR_BLANDAS_BLOQUES, RECTOR_CARPETAS_ORDEN, RECTOR_PSICO_BLOQUES, rector100Aptitudes, rector100Comportamentales } from "@/lib/bank-v3/rector-100-2026";
import { COORD_CARPETAS_ORDEN, coord100Aptitudes, coord100Comportamentales } from "@/lib/bank-v3/coordinador-100-2026";
import { complementos2026 } from "@/lib/bank-v3/complementos-2026";
import { coordinadorPropias2026 } from "@/lib/bank-v3/coordinador-propias-2026";
import { ascensoNuevas2026 } from "@/lib/bank-v3/ascenso-nuevas-2026";
import { ingresoMatematicas } from "@/lib/bank-v3/areas/ingreso-matematicas";
import { ingresoBlandas2026, ingresoPsicotecnica2026 } from "@/lib/bank-v3/ingreso-comun-2026";
import { SOCIALES_BLOQUES, SOCIALES_TAMANOS, ingresoSociales130, socialesComunCuantitativo, socialesComunLectura, socialesComunPsicotecnica } from "@/lib/bank-v3/areas/ingreso-sociales-130";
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
import { preescolarDisciplinar } from "@/lib/bank-v3/areas/preescolar-disciplinar-100";
import { primariaDisciplinar } from "@/lib/bank-v3/areas/primaria-disciplinar-100";
import { ORIENTADOR_BLOQUES, orientadorEscolar } from "@/lib/bank-v3/areas/orientador-100";
import { RECTOR_DIDACTICA_ORDEN, RECTOR_EVALUACION_ORDEN, RECTOR_LC_RETIRADAS, RECTOR_RC_RETIRADAS, rectorExpertoPedagogico, rectorGeneralesCuantitativo, rectorGeneralesLectura } from "@/lib/bank-v3/rector-generales-2026";
import { COORDINADOR_DIDACTICA_ORDEN, COORDINADOR_EVALUACION_ORDEN, COORDINADOR_GENERALES_NIVEL, COORDINADOR_LC_RETIRADAS, COORDINADOR_RC_RETIRADAS, coordinadorExpertoPedagogico, coordinadorGeneralesCuantitativo, coordinadorGeneralesLectura } from "@/lib/bank-v3/coordinador-generales-2026";
import { INGRESO_DIDACTICA_ORDEN, INGRESO_EVALUACION_ORDEN, INGRESO_LC_RETIRADAS, INGRESO_RC_RETIRADAS, ingresoGeneralesCuantitativo, ingresoGeneralesDidactica, ingresoGeneralesLectura } from "@/lib/bank-v3/ingreso-generales-2026";
import { ASCENSO_CRITERIOS, ASCENSO_PRACTICA_ORDEN, ascensoPractica2026 } from "@/lib/bank-v3/ascenso-practica-2026";


const all = (bank: Parameters<typeof levelsFor>[0]) => levelsFor(bank).flatMap(l => l.questions);
// Coordinador (18 dic 2026): sus bloques de 25 de lectura crítica y razonamiento cuantitativo comparten con ingreso estos casos de contexto institucional.
const COORDINADOR_LC_COMPARTIDAS = ["ing-g-lc-3", "ing-g-lc-6", "ing-g-lc-11", "ing-g-lc-13"];
const COORDINADOR_RC_COMPARTIDAS = ["ing-g-rc-1", "ing-g-rc-4", "ing-g-rc-11"];
const byLevel = (qs: PracticeQuestion[]) => [...qs].sort((a, b) => (a.level ?? 0) - (b.level ?? 0));


/** Carpetas por área (Enadis, 19 dic 2026): cada área se organiza en carpetas con nombre; cada carpeta, en bloques de 10 a 18 preguntas. */
const AREA_CARPETAS: Record<string, [string, RegExp][]> = {
  matematicas: [["Pensamiento numérico y métrico", /numérico|métrico/], ["Pensamiento espacial y variacional", /espacial|variacional/], ["Pensamiento aleatorio, procesos y evaluación", /aleatorio|procesos|evaluación/]],
  lengua: [["Literatura, semiótica y lingüística", /Literatura|Semiótica|Lingüística/], ["Producción textual, argumentación y didáctica", /./]],
  naturales: [["Entorno vivo y procesos químicos", /biología|químicos/], ["Procesos físicos, CTS y didáctica", /./]],
  ingles: [["Avisos, imágenes y textos discontinuos", /Imagen|Caricatura|discontinuo/], ["Textos continuos y casos de aula", /./]],
  "educacion-fisica": [["Competencia motriz", /^Motriz/], ["Actividad física, salud y expresión corporal", /Actividad física|Expresiva|Axiológica/], ["Didáctica, evaluación e inclusión", /./]],
  preescolar: [["Desarrollo infantil y pensamiento matemático", /Desarrollo|Pensamiento matemático/], ["Actividades rectoras y lenguaje", /Juego|Arte|Literatura|Exploración/], ["Currículo, evaluación e inclusión", /Currículo|Evaluación|Inclusión/], ["Familia, transiciones y protección", /./]],
  primaria: [["Matemáticas", /^Matemáticas/], ["Lengua castellana", /^Lengua/], ["Ciencias naturales y tecnología", /^Ciencias naturales|Tecnología/], ["Sociales, ciudadanía, inglés y artística", /./]],
};
const tamanosCarpeta = (n: number) => { const k = Math.max(1, Math.floor(n / 10)); return Array.from({ length: k }, (_, i) => Math.floor(n / k) + (i < n % k ? 1 : 0)); };
export function conCarpetas(c: ExamComponent): ExamComponent {
  const g = AREA_CARPETAS[c.id];
  if (!g) return c;
  const comp = (q: PracticeQuestion) => q.competency.replace(/^[^·]*· /, "");
  const grupos = g.map(([name, re]) => ({ name, re, qs: [] as PracticeQuestion[] }));
  for (const q of c.questions) (grupos.find(x => x.re.test(comp(q))) ?? grupos[grupos.length - 1]!).qs.push(q);
  const names: string[] = [], sizes: number[] = [];
  for (const x of grupos) tamanosCarpeta(x.qs.length).forEach((sz, i, arr) => { names.push(arr.length > 1 ? `${x.name} · bloque ${i + 1}` : `${x.name} · bloque 1`); sizes.push(sz); });
  const { blockSize: _omit, ...rest } = c;
  // La prueba gratis conserva las 10 preguntas de nivel 1 de siempre; también forman parte de sus carpetas.
  return { ...rest, questions: grupos.flatMap(x => x.qs), blockNames: names, blockSizes: sizes, free: c.questions.slice(0, 10) };
}

/** Componentes de la prueba por cargo (Anexo Técnico 2026, numeral 2.1; ascenso: Resolución MEN 018987 de 2025). */
export function examComponents(profile: SimulationProfile): ExamComponent[] {
  // Rector y Coordinador suman sus preguntas propias de contexto directivo a los componentes comunes y a gestión académica.
  // La prueba gratis de cada cargo (18 dic 2026) incluye lectura crítica, razonamiento y comportamentales: van a los componentes comunes.
  const extra = profile === "rector" ? [...rectorPropias2026, ...rectorBanco2026] : profile === "coordinador" ? coordinadorPropias2026 : [];
  const nucleo = [...extra.filter(q => /^(Lectura crítica|Razonamiento cuantitativo)$/.test(q.competency)), ...extra.filter(q => q.competency === "Competencias blandas").map(q => ({ ...q, competency: (profile === "rector" ? "Blandas · liderazgo directivo" : "Blandas · liderazgo y convivencia") })), ...(profile === "ascenso-reubicacion" ? [] : all(profile).filter(q => /^(Lectura crítica|Razonamiento cuantitativo|Blandas)/.test(q.competency))), ...all("nucleo-comun")];
  const own = [...all(profile), ...extra.filter(q => q.competency === "Gestión académica"), ...(profile === "ascenso-reubicacion" ? ascensoNuevas2026 : []), ...complementos2026.filter(c => c.profile === profile).map(c => c.question), ...(profile === "rector" ? rectorExpertoPedagogico : []), ...(profile === "coordinador" ? coordinadorExpertoPedagogico : []), ...(profile === "rector" ? rectorBanco2026.filter(q => !/^(Lectura crítica|Razonamiento cuantitativo|Competencias blandas|Gestión académica)$/.test(q.competency)) : [])];
  const pick = (qs: PracticeQuestion[], re: RegExp) => byLevel(qs.filter(q => re.test(q.competency)));
  const retiradasLC = profile === "rector" ? RECTOR_LC_RETIRADAS : profile === "coordinador" ? COORDINADOR_LC_RETIRADAS : profile === "ingreso-docente" ? INGRESO_LC_RETIRADAS : [];
  const retiradasRC = profile === "rector" ? ["nc-lc-3", ...RECTOR_RC_RETIRADAS] : profile === "coordinador" ? COORDINADOR_RC_RETIRADAS : profile === "ingreso-docente" ? INGRESO_RC_RETIRADAS : [];
  const ajustaNivel = (q: PracticeQuestion): PracticeQuestion => { const n = profile === "coordinador" ? COORDINADOR_GENERALES_NIVEL[q.id] : undefined; return n ? { ...q, level: n } : q; };
  const comunes: ExamComponent[] = [
    // Ingreso docente (18 dic 2026): bloque de 25 de lectura crítica = 11 del núcleo y del banco de ingreso + 14 nuevas.
    { id: "lectura", group: "comunes", title: "Lectura crítica", what: "Comprender, interpretar y evaluar textos.", questions: byLevel(pick([...nucleo, ...(profile === "ingreso-docente" ? ingresoGeneralesLectura : profile === "coordinador" ? [...ingresoGeneralesLectura.filter(q => COORDINADOR_LC_COMPARTIDAS.includes(q.id)), ...coordinadorGeneralesLectura] : profile === "rector" ? rectorGeneralesLectura : [])], /^Lectura crítica$/).filter(q => !(retiradasLC.includes(q.id))).map(ajustaNivel)), blockSize: 25 },
    { id: "cuantitativo", group: "comunes", title: "Razonamiento cuantitativo", what: "Datos, porcentajes y problemas escolares.", questions: byLevel(pick([...nucleo, ...(profile === "ingreso-docente" ? ingresoGeneralesCuantitativo : profile === "coordinador" ? [...ingresoGeneralesCuantitativo.filter(q => COORDINADOR_RC_COMPARTIDAS.includes(q.id)), ...coordinadorGeneralesCuantitativo] : profile === "rector" ? rectorGeneralesCuantitativo : [])], /^Razonamiento cuantitativo$/).filter(q => !(retiradasRC.includes(q.id))).map(ajustaNivel)), blockSize: 25 },
    // Rector y coordinador (18 dic 2026): las preguntas básicas retiradas de los bloques de 25 se eliminaron de la página (decisión de Enadis).
    { id: "blandas", group: "comunes", title: "Competencias blandas", what: "Liderazgo, ética, trabajo en equipo y ciudadanía.", questions: pick(nucleo, /^Blandas/) },
  ];
  // Carpeta común de Ingreso docente (Anexo Técnico 2026, num. 2.1 y 2.2; Enadis, 19 dic 2026): las preguntas de lectura crítica,
  // razonamiento cuantitativo y psicotécnica del banco de Sociales pasan a los componentes comunes, para todas las áreas.
  if (profile === "ingreso-docente") {
    comunes[0] = { ...comunes[0]!, questions: [...comunes[0]!.questions, ...socialesComunLectura] };
    comunes[1] = { ...comunes[1]!, questions: [...comunes[1]!.questions, ...socialesComunCuantitativo] };
    // Competencias blandas a 40 y psicotécnica a 40 (Enadis, 19 dic 2026).
    comunes[2] = { ...comunes[2]!, questions: [...comunes[2]!.questions, ...ingresoBlandas2026], blockSize: 10 };
    comunes.push({ id: "psicotecnica", group: "comunes", title: "Prueba psicotécnica", what: "Competencias comportamentales del docente en situaciones de aula y de la institución (Resolución MEN 3842 de 2022).", questions: [...socialesComunPsicotecnica, ...ingresoPsicotecnica2026], blockSize: 10, basis: "Anexo Técnico CNSC 2026, numeral 2.2; Decreto Ley 1278 de 2002, arts. 4 a 6; Resolución MEN 3842 de 2022" });
  }
  const propio: Record<SimulationProfile, ExamComponent[]> = {
    "ingreso-docente": [
      // Bloque 3 de competencias generales (Enadis, 18 dic 2026): didáctica y currículo, 25 preguntas ordenadas por nivel.
      { id: "ensenar", group: "pedagogicas", title: "Didáctica y currículo", what: "Planeación, estrategias de enseñanza, referentes curriculares, diversidad e inclusión en el aula.", questions: (() => {
        const byId = new Map([...nucleo, ...own, ...ingresoGeneralesDidactica].map(q => [q.id, q] as const));
        return INGRESO_DIDACTICA_ORDEN.map(o => ({ ...byId.get(o.id)!, competency: "Didáctica y currículo", level: o.nivel }));
      })(), blockSize: 25 },
      // Bloque 4 de competencias generales (Enadis, 18 dic 2026): evaluación y normatividad, 25 preguntas ordenadas por nivel.
      { id: "evaluar", group: "pedagogicas", title: "Evaluación y normatividad", what: "Evaluación formativa, SIEE y Decreto 1290; PEI, gobierno escolar, convivencia, inclusión y carrera docente.", questions: (() => {
        const byId = new Map([...nucleo, ...own].map(q => [q.id, q] as const));
        return INGRESO_EVALUACION_ORDEN.map(o => ({ ...byId.get(o.id)!, competency: "Evaluación y normatividad", level: o.nivel }));
      })(), blockSize: 25 },
    ],
    // Coordinador (Enadis, 18 dic 2026): bloques 3 y 4 de competencias generales, 25 preguntas cada uno, ordenadas por nivel.
    coordinador: [
      { id: "ensenar", group: "pedagogicas", title: "Didáctica y currículo", what: "Gestión curricular, acompañamiento pedagógico a docentes, articulación entre áreas y grados, e inclusión.", questions: (() => {
        const byId = new Map(own.map(q => [q.id, q] as const));
        return COORDINADOR_DIDACTICA_ORDEN.map(o => ({ ...byId.get(o.id)!, competency: "Didáctica y currículo", level: o.nivel }));
      })(), blockSize: 25 },
      { id: "evaluar", group: "pedagogicas", title: "Evaluación y normatividad", what: "SIEE y Decreto 1290; PIAR, Fondo de Servicios Educativos, asignación académica y convivencia escolar.", questions: (() => {
        const byId = new Map(own.map(q => [q.id, q] as const));
        return COORDINADOR_EVALUACION_ORDEN.map(o => ({ ...byId.get(o.id)!, competency: "Evaluación y normatividad", level: o.nivel }));
      })(), blockSize: 25 },
    ],
    // Rector (Enadis, 18 dic 2026): bloques 3 y 4 de competencias generales, 25 preguntas cada uno, ordenadas por nivel.
    rector: [
      { id: "ensenar", group: "pedagogicas", title: "Didáctica y currículo", what: "Liderazgo pedagógico, gestión curricular, uso de resultados, transiciones entre grados e inclusión.", questions: (() => {
        const byId = new Map(own.map(q => [q.id, q] as const));
        return RECTOR_DIDACTICA_ORDEN.map(o => ({ ...byId.get(o.id)!, competency: "Didáctica y currículo", level: o.nivel }));
      })(), blockSize: 25 },
      { id: "evaluar", group: "pedagogicas", title: "Evaluación y normatividad", what: "SIEE y Decreto 1290; Guía 34 y plan de mejoramiento; PEI, gobierno escolar, convivencia y Fondo de Servicios Educativos.", questions: (() => {
        const byId = new Map(own.map(q => [q.id, q] as const));
        return RECTOR_EVALUACION_ORDEN.map(o => ({ ...byId.get(o.id)!, competency: "Evaluación y normatividad", level: o.nivel }));
      })(), blockSize: 25 },
    ],
    // Ascenso (Enadis, 18 dic 2026): 100 preguntas en 4 bloques de 25 (5 contexto, 6 reflexión y planeación, 8 praxis, 6 ambiente).
    // La competencia de cada pregunta se muestra como su criterio, así el resultado agrupa los temas por criterio.
    "ascenso-reubicacion": [
      { id: "practica", group: "pedagogicas", title: "Prueba pedagógica: 4 criterios", what: "Contexto de la práctica, reflexión y planeación, praxis pedagógica y ambiente en el aula, en 4 bloques de 25.", questions: (() => {
        const byId = new Map([...own, ...ascensoPractica2026].map(q => [q.id, q] as const));
        return ASCENSO_PRACTICA_ORDEN.map(o => ({ ...byId.get(o.id)!, competency: ASCENSO_CRITERIOS[o.criterio], level: o.nivel }));
      })(), blockSize: 25, blockNames: ["Simulacro 1", "Simulacro 2", "Simulacro 3", "Simulacro 4"] },
      { id: "carrera", group: "pedagogicas", title: "Carrera y proceso", what: "Escalafón, requisitos e instrumentos del proceso.", questions: pick(own, /^Carrera y proceso$/) },
    ],
  };
  // Rector (Enadis, 19 dic 2026): 6 carpetas de 20 (una por componente) de la prueba de aptitudes y competencias básicas + 30 de juicio situacional.
  // Rector (19 dic 2026, Enadis): una carpeta por componente, con su nombre, bajo el título general de la prueba.
  const byId100 = new Map([...rector100Aptitudes, ...rector100Comportamentales].map(q => [q.id, q] as const));
  const rectorCarpeta = (competency: string) => (RECTOR_CARPETAS_ORDEN[competency] ?? []).map(id => byId100.get(id)!).filter(Boolean);
  const rectorComp = (id: string, title: string, competency: string, what: string): ExamComponent => ({ id, group: "comunes", title, what, questions: rectorCarpeta(competency), blockSize: 10, basis: "estructura de la prueba de aptitudes y competencias básicas para directivos docentes (CNSC, Anexo Técnico 2026, numeral 2.1) y funciones del rector (Ley 715 de 2001, art. 10)" });
  const rector100: ExamComponent[] = [
    // Organización por carpetas (Enadis, 19 dic 2026): componentes generales, competencias blandas, conocimientos del cargo y psicotécnica.
    { id: "generales", group: "comunes", title: "Componentes generales", what: "Lectura crítica (textos del contexto escolar) y razonamiento cuantitativo (tasas, porcentajes, tablas y gráficas de la institución).", questions: [...rectorCarpeta("Lectura crítica"), ...rectorCarpeta("Razonamiento cuantitativo")], blockNames: ["Lectura crítica · bloque 1", "Razonamiento cuantitativo · bloque 1"], blockSizes: [15, 15], basis: "componentes de lectura crítica y razonamiento cuantitativo de la prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1)" },
    { ...rectorComp("blandas", "Competencias blandas", "Competencias blandas", "Cuatro carpetas de 20 preguntas: liderazgo, ética, trabajo en equipo y ciudadanía en situaciones del cargo."), blockNames: RECTOR_BLANDAS_BLOQUES, blockSizes: RECTOR_BLANDAS_BLOQUES.map(() => 10), basis: "componente de competencias blandas de la prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1)" },
    { id: "cargo", group: "comunes", title: "Conocimientos del cargo", what: "Cuatro carpetas de 25 preguntas: gestión directiva, académica, administrativa y financiera, y comunitaria.", questions: [...rectorCarpeta("Conocimientos del cargo: gestión directiva"), ...rectorCarpeta("Conocimientos del cargo: gestión académica"), ...rectorCarpeta("Conocimientos del cargo: gestión administrativa y financiera"), ...rectorCarpeta("Conocimientos del cargo: gestión comunitaria")], blockNames: ["Gestión directiva · bloque 1", "Gestión directiva · bloque 2", "Gestión académica · bloque 1", "Gestión académica · bloque 2", "Gestión administrativa y financiera · bloque 1", "Gestión administrativa y financiera · bloque 2", "Gestión comunitaria · bloque 1", "Gestión comunitaria · bloque 2"], blockSizes: [13, 12, 13, 12, 13, 12, 13, 12], basis: "conocimientos del cargo en la prueba de aptitudes y competencias básicas (CNSC, Anexo Técnico 2026, numeral 2.1) y funciones del rector (Ley 715 de 2001, art. 10)" },
    { id: "comportamentales", group: "pedagogicas", title: "Prueba psicotécnica: competencias comportamentales", what: "Siete carpetas de 20 situaciones del cargo: liderazgo; relaciones interpersonales y comunicación; trabajo en equipo; negociación y mediación; compromiso social e institucional; iniciativa; orientación al logro (Anexo Técnico 2026, numeral 2.2).", questions: rectorCarpeta("Competencias comportamentales: juicio situacional"), blockNames: RECTOR_PSICO_BLOQUES, blockSizes: RECTOR_PSICO_BLOQUES.map(() => 10), basis: "competencias comportamentales del directivo docente (Guía 31 del MEN) y protocolo de entrevista anunciado por el MEN (2026)" },
  ];

  // Coordinador (19 dic 2026, Enadis): la misma organización por carpetas que rector.
  const byIdCoo = new Map([...coord100Aptitudes, ...coord100Comportamentales].map(q => [q.id, q] as const));
  const cooCarpeta = (competency: string) => (COORD_CARPETAS_ORDEN[competency] ?? []).map(id => byIdCoo.get(id)!).filter(Boolean);
  const cooComp = (id: string, title: string, competency: string, what: string): ExamComponent => ({ id, group: "comunes", title, what, questions: cooCarpeta(competency), blockSize: 10, basis: "estructura de la prueba de aptitudes y competencias básicas para directivos docentes (CNSC, Anexo Técnico 2026, numeral 2.1) y funciones del coordinador (Resolución MEN 3842 de 2022)" });
  const coord100: ExamComponent[] = [
    cooComp("lectura", "Lectura crítica", "Lectura crítica", "Comprender, interpretar y evaluar informes, actas, columnas y documentos de la coordinación."),
    cooComp("cuantitativo", "Razonamiento cuantitativo", "Razonamiento cuantitativo", "Tasas, porcentajes, promedios, horarios y tablas para decidir con datos de la institución."),
    cooComp("directiva", "Gestión directiva", "Conocimientos del cargo: gestión directiva", "Gobierno escolar, PEI, autoevaluación, plan de mejoramiento y comunicación entre sedes."),
    cooComp("academica", "Gestión académica", "Conocimientos del cargo: gestión académica", "Currículo, plan de estudios, SIEE, promoción, inclusión y proyectos pedagógicos."),
    cooComp("comunitaria", "Gestión comunitaria y convivencia", "Conocimientos del cargo: gestión comunitaria y convivencia", "Ruta de atención integral, situaciones tipo I, II y III, protección, familias y manual de convivencia."),
    cooComp("administrativa", "Gestión administrativa y talento humano", "Conocimientos del cargo: gestión administrativa y talento humano", "Asignación académica, horarios, jornada, permisos, acompañamiento, formación y bienestar docente."),
    { id: "comportamentales", group: "pedagogicas", title: "Competencias comportamentales: juicio situacional", what: "Situaciones del cargo con una respuesta más adecuada: liderazgo, comunicación, trabajo en equipo, negociación, compromiso e iniciativa.", questions: cooCarpeta("Competencias comportamentales: juicio situacional"), blockSize: 10, basis: "competencias comportamentales del directivo docente (Guía 31 del MEN)" },
  ];

  if (profile === "rector") return [...rector100, ...AREA_TESTS[profile]].filter(c => c.questions.length > 0);
  if (profile === "coordinador") return [...coord100, ...AREA_TESTS[profile]].filter(c => c.questions.length > 0);
  return [...(profile === "ascenso-reubicacion" ? [] : comunes), ...propio[profile], ...AREA_TESTS[profile]].filter(c => c.questions.length > 0);
}


/** Pruebas por área disciplinar (30 preguntas cada una). Se agregan las áreas a medida que se terminan y revisan. */
export const AREA_TESTS: Record<SimulationProfile, ExamComponent[]> = {
  "ingreso-docente": [
    { id: "matematicas", group: "areas", title: "Matemáticas", what: "Pensamientos numérico, espacial, métrico, aleatorio y variacional, y su didáctica.", questions: byLevel(ingresoMatematicas), basis: "ejes de la guía CNSC–ICFES anterior y Estándares del MEN (2006)" },
    { id: "lengua", group: "areas", title: "Lengua castellana", what: "Lingüística, gramática textual, producción escrita, literatura, medios, argumentación y didáctica.", questions: byLevel(ingresoLengua), basis: "competencias de Lectura Crítica del ICFES, Lineamientos de Lengua Castellana (1998) y Estándares del MEN (2006)" },
    { id: "naturales", group: "areas", title: "Ciencias naturales", what: "Biología, química, física, ciencia-tecnología-sociedad, educación ambiental y didáctica de las ciencias.", questions: byLevel(ingresoNaturales), basis: "competencias de Ciencias Naturales del ICFES, Lineamientos (1998) y Estándares del MEN (2006)" },
    { id: "ingles", group: "areas", title: "Inglés", what: "Competencia lingüística, pragmática y sociolingüística, y didáctica del inglés. Preguntas en inglés.", questions: byLevel(ingresoIngles), basis: "competencia comunicativa del MCER, Guía 22 del MEN (2006) y Lineamientos de Idiomas Extranjeros (1999)" },
    { id: "sociales", group: "areas", title: "Ciencias sociales", what: "Prueba gratis y carpetas del saber específico (pensamiento social, interpretación y análisis de perspectivas, pensamiento reflexivo y sistémico) y de la enseñanza del área (planeación y didáctica, evaluación formativa, inclusión y ruralidad).", questions: ingresoSociales130, blockNames: SOCIALES_BLOQUES, blockSizes: SOCIALES_TAMANOS, basis: "marco de referencia de Sociales y Ciudadanas Saber 11 (Icfes, 2019), Estándares Básicos de Competencias en Ciencias Sociales (MEN, 2006), Lineamientos Curriculares de Ciencias Sociales (MEN, 2026) y Resolución MEN 3842 de 2022" },
    { id: "educacion-fisica", group: "areas", title: "Educación física", what: "Disciplinar: competencias motriz, expresiva corporal y axiológica corporal, actividad física y salud, y juego y deporte educativo. Pedagógico: planeación, didáctica, evaluación, inclusión (PIAR) y convivencia escolar.", questions: byLevel(ingresoEducacionFisica), basis: "competencias pedagógicas para evaluar, formar y enseñar (Anexo Técnico CNSC 2026, numeral 2.1), Lineamientos curriculares (MEN, 2000), Orientaciones pedagógicas (MEN, Documento 15, 2010) y Orientaciones curriculares de Educación Física, Recreación y Deportes (MEN, 2022), y formato de ítems de la guía de orientación CNSC de 2022" },
    { id: "preescolar", group: "areas", title: "Preescolar", what: "Saberes disciplinares de educación inicial y preescolar: desarrollo infantil, actividades rectoras, lenguaje, pensamiento matemático, currículo, evaluación, inclusión, familia, transiciones y protección.", questions: preescolarDisciplinar, blockSize: 25, blockNames: ["Desarrollo infantil, fundamentos y pensamiento matemático", "Actividades rectoras y lenguaje", "Currículo, planeación, evaluación e inclusión", "Familia, transiciones, contexto y protección"], basis: "Ley 115 de 1994, Decreto 2247 de 1997, Ley 1804 de 2016, Decreto 1421 de 2017, Bases Curriculares para la Educación Inicial y Preescolar (MEN, 2017) y DBA de Transición" },
    { id: "primaria", group: "areas", title: "Primaria", what: "Saberes disciplinares de básica primaria (1.° a 5.°): los cinco pensamientos matemáticos, lengua castellana, ciencias naturales y tecnología, ciencias sociales, competencias ciudadanas, inglés y educación artística, con situaciones problema, tablas, gráficas y preguntas de afirmación-razón.", questions: primariaDisciplinar, blockSize: 25, blockNames: ["Matemáticas", "Lengua castellana", "Ciencias naturales y tecnología", "Sociales, ciudadanía, inglés y otras áreas"], basis: "Estándares Básicos de Competencias (MEN, 2006), DBA, Lineamientos curriculares, Guías 6, 22 y 30 del MEN y marcos de referencia Saber 3.°, 5.° y 9.° del Icfes" },
    { id: "orientador", group: "areas", title: "Docente orientador (psicoorientador)", what: "Prueba gratis y carpetas del cargo: gestión académica (orientación y proyectos; atención, inclusión y rutas), gestión administrativa (registro, seguimiento y normatividad), gestión comunitaria (familias y articulación interinstitucional) y competencias comportamentales.", questions: orientadorEscolar, blockSize: 10, blockNames: ORIENTADOR_BLOQUES, basis: "competencias y funciones del docente orientador en la Resolución MEN 003842 de 2022, Ley 1620 de 2013, Decreto 1421 de 2017, Ley 1098 de 2006 y Guía 31 del MEN" },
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
};/** Orden original de cada área (las pruebas de contenido lo usan); en el sitio se muestran por carpetas. */
export const AREA_TESTS_BASE_INGRESO: ExamComponent[] = AREA_TESTS["ingreso-docente"];
AREA_TESTS["ingreso-docente"] = AREA_TESTS["ingreso-docente"].map(conCarpetas);

