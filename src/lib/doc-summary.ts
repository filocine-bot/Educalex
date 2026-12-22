// «En 30 segundos»: resumen en lenguaje sencillo para docentes, directivos y familias (Enadis, 22 dic 2026).
// Solo afirma lo que ya está verificado en la ficha y en sus ideas clave, con el artículo de donde sale.

export type DocSummary = { queEs: string; paraQue: string; recuerda: string; fuente: string };

export const docSummary: Record<string, DocSummary> = {
  "ley-115-1994": {
    queEs: "La Ley General de Educación: organiza la educación en Colombia, sus fines, niveles, áreas y la vida de cada institución.",
    paraQue: "Explica qué se enseña, cómo se organiza un colegio y quiénes participan en sus decisiones: directivos, docentes, estudiantes y familias.",
    recuerda: "Cada institución construye su PEI con la comunidad y puede adaptar áreas a su región, dentro de la ley y los lineamientos del MEN.",
    fuente: "Ley 115 de 1994, arts. 5, 23, 73, 77 y 142 a 145",
  },
  "piar": {
    queEs: "El Plan Individual de Ajustes Razonables: un plan para cada estudiante con discapacidad, con los apoyos que necesita para aprender.",
    paraQue: "Garantiza que el estudiante aprenda en el aula con sus compañeros, con ajustes en la enseñanza, los materiales y la evaluación.",
    recuerda: "Lo construyen los docentes, el docente de apoyo, la familia y el estudiante en el primer trimestre, y lo acompaña si cambia de colegio.",
    fuente: "Decreto 1421 de 2017 (compilado en el Decreto 1075 de 2015)",
  },
  "ley-1620-2013": {
    queEs: "La ley que creó el Sistema Nacional de Convivencia Escolar para proteger los derechos de los estudiantes.",
    paraQue: "Ayuda a prevenir y atender el acoso escolar, el ciberacoso y otras situaciones que afectan la convivencia, con una ruta clara.",
    recuerda: "Cada institución tiene un comité escolar de convivencia, y cada caso sigue la Ruta de Atención: promoción, prevención, atención y seguimiento.",
    fuente: "Ley 1620 de 2013, arts. 2, 12, 29 y 30",
  },
};
