// Infografía de estudio por norma (Enadis, 22 dic 2026), con el estilo de la muestra que ella compartió:
// encabezado de marca, tarjetas por artículo con ícono, «¿Cuándo se aplica en la escuela?» y pie con fuente.
// Solo contenido verificado en el texto oficial de la norma, con su artículo.

export type StudyIcon = "doc" | "family" | "target" | "levels" | "areas" | "pei" | "rules" | "council" | "eval" | "inclusion" | "shield" | "route";
export type StudyArticle = { art: string; tema: string; dice: string; icon: StudyIcon };
export type StudyMoment = { cuando: string; que: string; arts: string };
export type DocStudy = { lema: string; articulos: StudyArticle[]; momentos: StudyMoment[]; fuente: string };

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
};
