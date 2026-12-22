// SOLO SERVIDOR Y PRUEBAS: arma los componentes con todas las preguntas. El navegador usa exam-outline.
import { levelsFor } from "@/lib/game-engine";
import type { ExamComponent } from "@/lib/exam-labels";
export * from "@/lib/exam-labels";
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-bank";
import { rectorPropias2026 } from "@/lib/bank-v3/rector-propias-2026";
import { rectorBanco2026 } from "@/lib/bank-v3/rector-banco-2026";
import * as RECTOR400 from "@/lib/bank-v3/rector-100-2026";
import * as COORD400 from "@/lib/bank-v3/coordinador-100-2026";
import { complementos2026 } from "@/lib/bank-v3/complementos-2026";
import { coordinadorPropias2026 } from "@/lib/bank-v3/coordinador-propias-2026";
import { ascensoNuevas2026 } from "@/lib/bank-v3/ascenso-nuevas-2026";
import { directorRural2026, directorRuralGratis, DIRECTOR_RURAL_BLOQUES, DIRECTOR_RURAL_TAMANOS } from "@/lib/bank-v3/director-rural-2026";
import { MATEMATICAS410_BLOQUES, MATEMATICAS410_TAMANOS, ingresoMatematicas410 } from "@/lib/bank-v3/areas/ingreso-matematicas-410";
import { ingresoBlandas2026, ingresoPsicotecnica2026 } from "@/lib/bank-v3/ingreso-comun-2026";
import { socialesComunCuantitativo, socialesComunLectura, socialesComunPsicotecnica } from "@/lib/bank-v3/areas/ingreso-sociales-130";
import { SOCIALES410_BLOQUES, SOCIALES410_TAMANOS, ingresoSociales410 } from "@/lib/bank-v3/areas/ingreso-sociales-410";
import { ECONOMICAS410_BLOQUES, ECONOMICAS410_TAMANOS, ingresoEconomicas410 } from "@/lib/bank-v3/areas/ingreso-economicas-410";
import { NATURALES410_BLOQUES, NATURALES410_TAMANOS, ingresoNaturales410 } from "@/lib/bank-v3/areas/ingreso-naturales-410";
import { FILOSOFIA410_BLOQUES, FILOSOFIA410_TAMANOS, ingresoFilosofia410 } from "@/lib/bank-v3/areas/ingreso-filosofia-410";
import { ARTISTICA410_BLOQUES, ARTISTICA410_TAMANOS, ingresoArtistica410 } from "@/lib/bank-v3/areas/ingreso-artistica-410";
import { TECNOLOGIA410_BLOQUES, TECNOLOGIA410_TAMANOS, ingresoTecnologia410 } from "@/lib/bank-v3/areas/ingreso-tecnologia-410";
import { ETICA410_BLOQUES, ETICA410_TAMANOS, ingresoEtica410 } from "@/lib/bank-v3/areas/ingreso-etica-410";
import { RELIGION410_BLOQUES, RELIGION410_TAMANOS, ingresoReligion410 } from "@/lib/bank-v3/areas/ingreso-religion-410";
import { LENGUA410_BLOQUES, LENGUA410_TAMANOS, ingresoLengua410 } from "@/lib/bank-v3/areas/ingreso-lengua-410";
import { INGLES410_BLOQUES, INGLES410_TAMANOS, ingresoIngles410 } from "@/lib/bank-v3/areas/ingreso-ingles-410";
import { EDFISICA_BLOQUES, EDFISICA_TAMANOS, ingresoEducacionFisica410 } from "@/lib/bank-v3/areas/ingreso-educacion-fisica-410";
import { ascensoEducacionFisica } from "@/lib/bank-v3/areas/ascenso-educacion-fisica";
import { ascensoMatematicas } from "@/lib/bank-v3/areas/ascenso-matematicas";
import { ascensoLengua } from "@/lib/bank-v3/areas/ascenso-lengua";
import { ascensoSociales } from "@/lib/bank-v3/areas/ascenso-sociales";
import { ascensoNaturales } from "@/lib/bank-v3/areas/ascenso-naturales";
import { ascensoIngles } from "@/lib/bank-v3/areas/ascenso-ingles";
import { PREESCOLAR410_BLOQUES, PREESCOLAR410_TAMANOS, ingresoPreescolar410 } from "@/lib/bank-v3/areas/ingreso-preescolar-410";
import { PRIMARIA410_BLOQUES, PRIMARIA410_TAMANOS, ingresoPrimaria410 } from "@/lib/bank-v3/areas/ingreso-primaria-410";
import { ORIENTADOR410_BLOQUES, ORIENTADOR410_TAMANOS, orientador410 } from "@/lib/bank-v3/areas/orientador-410";
import { RECTOR_DIDACTICA_ORDEN, RECTOR_EVALUACION_ORDEN, RECTOR_LC_RETIRADAS, RECTOR_RC_RETIRADAS, rectorExpertoPedagogico, rectorGeneralesCuantitativo, rectorGeneralesLectura } from "@/lib/bank-v3/rector-generales-2026";
import { COORDINADOR_DIDACTICA_ORDEN, COORDINADOR_EVALUACION_ORDEN, COORDINADOR_GENERALES_NIVEL, COORDINADOR_LC_RETIRADAS, COORDINADOR_RC_RETIRADAS, coordinadorExpertoPedagogico, coordinadorGeneralesCuantitativo, coordinadorGeneralesLectura } from "@/lib/bank-v3/coordinador-generales-2026";
import { INGRESO_DIDACTICA_ORDEN, INGRESO_EVALUACION_ORDEN, INGRESO_LC_RETIRADAS, INGRESO_RC_RETIRADAS, ingresoGeneralesCuantitativo, ingresoGeneralesDidactica, ingresoGeneralesLectura } from "@/lib/bank-v3/ingreso-generales-2026";
import { ASCENSO_CRITERIOS, ASCENSO_PRACTICA_ORDEN, ascensoPractica2026 } from "@/lib/bank-v3/ascenso-practica-2026";


const all = (bank: Parameters<typeof levelsFor>[0]) => levelsFor(bank).flatMap(l => l.questions);
// Coordinador (18 dic 2026): sus bloques de 25 de lectura crítica y razonamiento cuantitativo comparten con ingreso estos casos de contexto institucional.
const COORDINADOR_LC_COMPARTIDAS = ["ing-g-lc-3", "ing-g-lc-6", "ing-g-lc-11", "ing-g-lc-13"];
const COORDINADOR_RC_COMPARTIDAS = ["ing-g-rc-1", "ing-g-rc-4", "ing-g-rc-11"];
const byLevel = (qs: PracticeQuestion[]) => [...qs].sort((a, b) => (a.level ?? 0) - (b.level ?? 0));


/** Matemáticas (Enadis, 19 dic 2026): todo en la carpeta del área, en el orden de su banco: gratis, generales, pensamientos, enseñanza y psicotécnica. */
const MATEMATICAS_AREA = { questions: ingresoMatematicas410, blockNames: MATEMATICAS410_BLOQUES, blockSizes: MATEMATICAS410_TAMANOS };

/** Carpetas por área (Enadis, 19 dic 2026): cada área se organiza en carpetas con nombre; cada carpeta, en bloques de 10 a 18 preguntas. */
const AREA_CARPETAS: Record<string, [string, RegExp][]> = {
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
    // Competencias blandas a 40 y psicotécnica a 40 (Enadis, 19 dic 2026). Las preguntas generales de los bancos de cada área
    // (Matemáticas, Educación física) se muestran dentro de la carpeta del área, no aquí: todo en un solo lugar.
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
  // Rector y coordinador (Enadis, 19 dic 2026): 400 preguntas cada uno, organizadas en carpetas según el Anexo Técnico CNSC 2026.
  // Prueba de aptitudes y competencias básicas: componentes generales (40), competencias blandas (100) y conocimientos del cargo (120);
  // prueba psicotécnica: siete carpetas de 20, una por competencia comportamental del directivo docente.
  const directivo400 = (apt: PracticeQuestion[], psi: PracticeQuestion[], carpetas: Record<string, string[]>, nombres: { generales: string[]; blandas: string[]; cargo: string[]; psico: string[] }, cargoWhat: string, funciones: string): ExamComponent[] => {
    const byId = new Map([...apt, ...psi].map(q => [q.id, q] as const));
    const pick = (k: string) => (carpetas[k] ?? []).map(id => byId.get(id)!).filter(Boolean);
    const anexo = "CNSC, Anexo Técnico 2026";
    return [
      { id: "generales", group: "comunes", title: "Componentes generales", what: "Lectura crítica (20) y razonamiento cuantitativo (20) con textos y datos del contexto escolar.", questions: pick("generales"), blockNames: nombres.generales, blockSizes: nombres.generales.map(() => 10), basis: `componentes de lectura crítica y razonamiento cuantitativo de la prueba de aptitudes y competencias básicas (${anexo}, numeral 2.1)` },
      { id: "blandas", group: "comunes", title: "Competencias blandas", what: "Cuatro carpetas de 25 preguntas: liderazgo, ética, trabajo en equipo y ciudadanía en situaciones del cargo.", questions: pick("blandas"), blockNames: nombres.blandas, blockSizes: nombres.blandas.map((_, k) => (k % 2 === 0 ? 13 : 12)), basis: `componente de competencias blandas de la prueba de aptitudes y competencias básicas (${anexo}, numeral 2.1)` },
      { id: "cargo", group: "comunes", title: "Conocimientos del cargo", what: cargoWhat, questions: pick("cargo"), blockNames: nombres.cargo, blockSizes: nombres.cargo.map(() => 10), basis: `conocimientos del cargo en la prueba de aptitudes y competencias básicas (${anexo}, numeral 2.1) y ${funciones}` },
      { id: "comportamentales", group: "pedagogicas", title: "Prueba psicotécnica: competencias comportamentales", what: "Siete carpetas de 20 situaciones del cargo: liderazgo; relaciones interpersonales y comunicación; trabajo en equipo; negociación y mediación; compromiso social e institucional; iniciativa; orientación al logro (Anexo Técnico 2026, numeral 2.2).", questions: pick("comportamentales"), blockNames: nombres.psico, blockSizes: nombres.psico.map(() => 10), basis: "competencias comportamentales del directivo docente (MEN, Guía 31) evaluadas en la prueba psicotécnica (CNSC, Anexo Técnico 2026, numeral 2.2)" },
    ];
  };
  const rector100 = directivo400(RECTOR400.rector100Aptitudes, RECTOR400.rector100Comportamentales, RECTOR400.RECTOR_CARPETAS,
    { generales: RECTOR400.RECTOR_GENERALES_BLOQUES, blandas: RECTOR400.RECTOR_BLANDAS_BLOQUES, cargo: RECTOR400.RECTOR_CARGO_BLOQUES, psico: RECTOR400.RECTOR_PSICO_BLOQUES },
    "Cuatro carpetas de 30 preguntas: gestión directiva, académica, administrativa y financiera, y comunitaria.", "funciones del rector (Ley 715 de 2001, art. 10)");
  const coord100 = directivo400(COORD400.coord100Aptitudes, COORD400.coord100Comportamentales, COORD400.COORD_CARPETAS,
    { generales: COORD400.COORD_GENERALES_BLOQUES, blandas: COORD400.COORD_BLANDAS_BLOQUES, cargo: COORD400.COORD_CARGO_BLOQUES, psico: COORD400.COORD_PSICO_BLOQUES },
    "Cuatro carpetas de 30 preguntas: gestión directiva, académica, comunitaria y convivencia, y administrativa y talento humano.", "funciones del coordinador (Resolución MEN 3842 de 2022)");

  if (profile === "rector") return [...rector100, ...AREA_TESTS[profile]].filter(c => c.questions.length > 0);
  if (profile === "coordinador") return [...coord100, ...AREA_TESTS[profile]].filter(c => c.questions.length > 0);
  return [...(profile === "ascenso-reubicacion" ? [] : comunes), ...propio[profile], ...AREA_TESTS[profile]].filter(c => c.questions.length > 0);
}


/** Pruebas por área disciplinar (30 preguntas cada una). Se agregan las áreas a medida que se terminan y revisan. */
export const AREA_TESTS: Record<SimulationProfile, ExamComponent[]> = {
  "ingreso-docente": [
    { id: "matematicas", group: "areas", title: "Matemáticas", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, los cuatro pensamientos matemáticos, la enseñanza del área (planeación, evaluación, inclusión) y prueba psicotécnica.", ...MATEMATICAS_AREA, basis: "Lineamientos curriculares de Matemáticas (MEN, 1998), Estándares Básicos de Competencias en Matemáticas (MEN, 2006), Decreto 1075 de 2015 (SIEE y educación inclusiva), Anexo Técnico CNSC 2026 y Resolución MEN 3842 de 2022" },
    { id: "lengua", group: "areas", title: "Lengua castellana", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, producción y comprensión textual, lingüística, otros sistemas simbólicos, literatura, ética de la comunicación, planeación, desarrollo y seguimiento de la práctica, y prueba psicotécnica.", questions: ingresoLengua410, blockNames: LENGUA410_BLOQUES, blockSizes: LENGUA410_TAMANOS, basis: "Lineamientos Curriculares de Lengua Castellana (MEN, 1998), Estándares Básicos de Competencias (MEN, 2006), DBA de Lenguaje, Decreto 1075 de 2015, Anexo Técnico CNSC 2026 y Resolución MEN 3842 de 2022" },
    { id: "naturales", group: "areas", title: "Ciencias naturales", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, entorno vivo (biología), procesos químicos, procesos físicos, ciencia, tecnología, sociedad e indagación, planeación, desarrollo y seguimiento de la práctica, y prueba psicotécnica.", questions: ingresoNaturales410, blockNames: NATURALES410_BLOQUES, blockSizes: NATURALES410_TAMANOS, basis: "Estándares Básicos de Competencias en Ciencias Naturales (MEN, 2004), Lineamientos curriculares de Ciencias Naturales y Educación Ambiental (MEN, 1998), Guía de orientación Saber 11.° 2026-2 del Icfes (uso comprensivo, explicación de fenómenos e indagación), Anexo Técnico CNSC 2026 y Resolución MEN 3842 de 2022" },
    { id: "ingles", group: "areas", title: "Inglés", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, disciplinar en inglés (textos, avisos y datos; competencia comunicativa; didáctica del inglés), competencias pedagógicas y prueba psicotécnica.", questions: ingresoIngles410, blockNames: INGLES410_BLOQUES, blockSizes: INGLES410_TAMANOS, basis: "competencia comunicativa del MCER, Guía 22 del MEN (2006), Lineamientos de Idiomas Extranjeros (1999), Decreto 1290 de 2009 y Anexo Técnico CNSC 2026" },
    { id: "sociales", group: "areas", title: "Ciencias sociales", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, pensamiento social, interpretación y análisis de perspectivas, pensamiento reflexivo y sistémico, la enseñanza del área (planeación, evaluación, inclusión) y prueba psicotécnica.", questions: ingresoSociales410, blockNames: SOCIALES410_BLOQUES, blockSizes: SOCIALES410_TAMANOS, basis: "marco de referencia de Sociales y Ciudadanas Saber 11 (Icfes, 2019), Estándares Básicos de Competencias en Ciencias Sociales (MEN, 2006), Lineamientos Curriculares de Ciencias Sociales (MEN, 2026) y Resolución MEN 3842 de 2022" },
    { id: "economicas", group: "areas", title: "Ciencias económicas y políticas", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, Economía, Política, investigación científica social, la enseñanza del área (planeación, desarrollo, seguimiento y mejora) y prueba psicotécnica.", questions: ingresoEconomicas410, blockNames: ECONOMICAS410_BLOQUES, blockSizes: ECONOMICAS410_TAMANOS, basis: "Documento Guía 2014_DG04 de Ciencias Económicas y Políticas (MEN, 2014), Estándares Básicos de Competencias en Ciencias Sociales (MEN, 2004), Decreto 1075 de 2015, Anexo Técnico CNSC 2026 y Resolución MEN 003842 de 2022" },
    { id: "filosofia", group: "areas", title: "Filosofía", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, conocimiento, ciencia y realidad, moral, ética y política, estética, lógica, argumentación y lenguaje, planeación, desarrollo y seguimiento de la práctica, y prueba psicotécnica.", questions: ingresoFilosofia410, blockNames: FILOSOFIA410_BLOQUES, blockSizes: FILOSOFIA410_TAMANOS, basis: "Orientaciones pedagógicas para la Filosofía en la Educación Media (MEN, Documento N.º 14, 2010), Ley 115 de 1994 (art. 31), Decreto 1075 de 2015 (SIEE y educación inclusiva), Anexo Técnico CNSC 2026 y Resolución MEN 003842 de 2022" },
    { id: "artistica", group: "areas", title: "Educación artística", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, sensibilidad, apreciación estética, comunicación, planeación, desarrollo y seguimiento de la práctica, y prueba psicotécnica.", questions: ingresoArtistica410, blockNames: ARTISTICA410_BLOQUES, blockSizes: ARTISTICA410_TAMANOS, basis: "Orientaciones pedagógicas para la Educación Artística en Básica y Media (MEN, Documento N.º 16, 2010), Orientaciones curriculares de educación artística y cultural para la media (MEN y UPN, 2019), Ley 2555 de 2025 (Artes al Aula), Decreto 1075 de 2015 (SIEE y educación inclusiva), Anexo Técnico CNSC 2026 y Resolución MEN 003842 de 2022" },
    { id: "tecnologia", group: "areas", title: "Tecnología e Informática", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, naturaleza y evolución de la tecnología, apropiación y uso, solución de problemas, tecnología, informática y sociedad, planeación, desarrollo y seguimiento de la práctica, y prueba psicotécnica.", questions: ingresoTecnologia410, blockNames: TECNOLOGIA410_BLOQUES, blockSizes: TECNOLOGIA410_TAMANOS, basis: "Orientaciones curriculares para el área de Tecnología e Informática (MEN, 2022), Guía 30 Ser competente en tecnología (MEN, 2008), Ley 1581 de 2012, Ley 1620 de 2013, Ley 1672 de 2013, Decreto 1075 de 2015 (SIEE y educación inclusiva), Anexo Técnico CNSC 2026 y Resolución MEN 003842 de 2022" },
    { id: "etica", group: "areas", title: "Ética y valores humanos", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, competencias ciudadanas (conocimientos, cognitivas, emocionales, comunicativas e integradoras), planeación, desarrollo y seguimiento de la práctica, y prueba psicotécnica.", questions: ingresoEtica410, blockNames: ETICA410_BLOQUES, blockSizes: ETICA410_TAMANOS, basis: "Lineamientos curriculares de Educación Ética y Valores Humanos (MEN, 1998), Lineamientos curriculares para la formación ciudadana y el desarrollo socioemocional (MEN, 2026), Estándares Básicos de Competencias Ciudadanas (MEN, 2004), Ley 1620 de 2013, Ley 1098 de 2006, Ley 1732 de 2014, Decreto 1075 de 2015 (SIEE y educación inclusiva), Anexo Técnico CNSC 2026 y Resolución MEN 003842 de 2022" },
    { id: "religion", group: "areas", title: "Educación religiosa", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, los cuatro ejes disciplinares del área (lo religioso y el sentido; ecumenismo y diálogo interreligioso; lo disciplinar y sus mediaciones; las culturas, los contextos y lo religioso), planeación, desarrollo y seguimiento de la práctica, y prueba psicotécnica.", questions: ingresoReligion410, blockNames: RELIGION410_BLOQUES, blockSizes: RELIGION410_TAMANOS, basis: "Documento Guía 2014_DG09 de Educación Religiosa (MEN), Constitución Política (arts. 18, 19 y 68), Ley 133 de 1994, Ley 115 de 1994 (arts. 23 y 24), Decreto 1075 de 2015 (compila el Decreto 4500 de 2006), Circular MEN 21 de 2023, Sentencias T-357 de 2024 y T-524 de 2017, Anexo Técnico CNSC 2026 y Resolución MEN 003842 de 2022" },
    { id: "educacion-fisica", group: "areas", title: "Educación física", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, competencias motriz (desarrollo motriz, condición física, iniciación deportiva), expresiva y axiológica corporal, la enseñanza del área y prueba psicotécnica.", questions: ingresoEducacionFisica410, blockNames: EDFISICA_BLOQUES, blockSizes: EDFISICA_TAMANOS, basis: "Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010), Decreto 1075 de 2015 (SIEE y educación inclusiva), Anexo Técnico CNSC 2026 y Resolución MEN 3842 de 2022" },
    { id: "preescolar", group: "areas", title: "Preescolar", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, desarrollo infantil y pensamiento matemático, actividades rectoras y lenguaje, currículo, evaluación e inclusión, familia, transiciones y protección, y prueba psicotécnica.", questions: ingresoPreescolar410, blockNames: PREESCOLAR410_BLOQUES, blockSizes: PREESCOLAR410_TAMANOS, basis: "Ley 115 de 1994, Decreto 2247 de 1997, Ley 1804 de 2016, Decreto 1421 de 2017, Bases Curriculares para la Educación Inicial y Preescolar (MEN, 2017), DBA de Transición, Anexo Técnico CNSC 2026 y Resolución MEN 3842 de 2022" },
    { id: "primaria", group: "areas", title: "Primaria", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, matemáticas, lengua castellana, ciencias naturales y tecnología, sociales, ciudadanía, inglés y artística, con situaciones problema, tablas y gráficas, y prueba psicotécnica.", questions: ingresoPrimaria410, blockNames: PRIMARIA410_BLOQUES, blockSizes: PRIMARIA410_TAMANOS, basis: "Estándares Básicos de Competencias (MEN, 2006), DBA, Lineamientos curriculares, Guías 6, 22 y 30 del MEN, marcos de referencia Saber 3.°, 5.° y 9.° del Icfes, Anexo Técnico CNSC 2026 y Resolución MEN 3842 de 2022" },
    { id: "orientador", group: "areas", title: "Docente orientador (psicoorientador)", what: "Todo en un solo lugar: prueba gratis, lectura crítica, razonamiento cuantitativo, competencias blandas, gestión académica (proyectos de orientación, saberes de prevención y convivencia, atención a estudiantes y familias, protocolos de atención integral), gestión administrativa (recursos; normatividad, rutas y participación), gestión comunitaria (comunicación; interacción con la comunidad) y prueba psicotécnica.", questions: orientador410, blockNames: ORIENTADOR410_BLOQUES, blockSizes: ORIENTADOR410_TAMANOS, basis: "Anexo Técnico CNSC 2026 (num. 2.1 y 2.2), competencias funcionales y comportamentales del docente orientador en la Resolución MEN 003842 de 2022, Ley 1620 de 2013, Decreto 1965 de 2013, Decreto 1421 de 2017 y Ley 1098 de 2006" },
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
  // Director rural (Enadis, 21 dic 2026): carpeta de 410 dentro del perfil de rector, como las demás carpetas: 10 gratis + 400.
  rector: [{ id: "director-rural", group: "areas", title: "Director rural", what: "Carpeta del cargo de director rural (410 preguntas: 10 gratis y 400 con la preparación), con la estructura de la prueba (CNSC): componentes generales, competencias blandas, conocimientos del cargo en las cuatro gestiones y psicotécnica, en centros educativos rurales de preescolar y básica primaria.", questions: directorRural2026, blockNames: DIRECTOR_RURAL_BLOQUES, blockSizes: DIRECTOR_RURAL_TAMANOS, free: directorRuralGratis, basis: "aptitudes y competencias básicas y psicotécnica del cargo de director rural (CNSC, Anexo Técnico 2026, numerales 2.1 y 2.2; Decreto Ley 1278 de 2002, art. 6; Ley 715 de 2001, art. 10)" }],
};/** Orden original de cada área (las pruebas de contenido lo usan); en el sitio se muestran por carpetas. */
export const AREA_TESTS_BASE_INGRESO: ExamComponent[] = AREA_TESTS["ingreso-docente"];
AREA_TESTS["ingreso-docente"] = AREA_TESTS["ingreso-docente"].map(conCarpetas);
// Ascenso (Enadis, 21 dic 2026): las 15 áreas de ingreso completas (410 cada una) más, al final, la carpeta
// «Prueba pedagógica de ascenso» con las preguntas propias de ascenso por los 4 criterios (Res. MEN 018987 de 2025, art. 10).
export const ASCENSO_AREAS_PROPIAS: ExamComponent[] = AREA_TESTS["ascenso-reubicacion"];
const ASCENSO_PROPIAS = new Map(ASCENSO_AREAS_PROPIAS.map(a => [a.id, a] as const));
AREA_TESTS["ascenso-reubicacion"] = AREA_TESTS["ingreso-docente"].map(a => {
  const own = ASCENSO_PROPIAS.get(a.id);
  if (!own || !a.blockSizes) return { ...a };
  const sizes: number[] = [];
  for (let n = own.questions.length; n > 0; n -= 10) sizes.push(Math.min(10, n));
  return { ...a, questions: [...a.questions, ...own.questions], blockNames: [...(a.blockNames ?? []), ...sizes.map((_, j) => `Prueba pedagógica de ascenso · bloque ${j + 1}`)], blockSizes: [...a.blockSizes, ...sizes] };
});

