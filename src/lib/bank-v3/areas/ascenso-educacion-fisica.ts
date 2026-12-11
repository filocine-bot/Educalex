import type { PracticeQuestion } from "@/lib/simulation-bank";

// Prueba por área · Educación física · Ascenso y reubicación (40 preguntas en 10 casos de 4).
// Banco elaborado por Enadis Vargas (documento «Banco de preguntas – Saber específico Educación Física
// CNSC 2026», 11 dic 2026). Componente «conocimientos disciplinares … y competencias pedagógicas» del Anexo Técnico
// CNSC 2026 (numeral 2.1). Cuatro opciones (A, B, C, D), como las demás pruebas de EDUCALEX.
// 24 preguntas disciplinares y 16 pedagógicas: proporción editorial, no oficial. Competencias del área según las
// Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010), que las Orientaciones
// curriculares del MEN (2022) mantienen (motriz, expresiva corporal y axiológica corporal) junto con sus cuatro núcleos de
// formación, verificadas el 10 dic 2026 en mineducacion.gov.co. Los lineamientos de julio de 2026 no reemplazan esta área. Casos ficticios.
// Ajustes EDUCALEX (10 dic 2026, aprobados por Enadis): se agregó una cuarta opción a cada pregunta, se redistribuyeron
// las claves (10 por letra) y se equilibró la extensión de las opciones para que la correcta no se delate por ser la más
// larga. Los casos, las respuestas correctas y sus justificaciones se conservan; cada justificación explica la opción nueva.
export const ascensoEducacionFisica: PracticeQuestion[] = [
  {
    "id": "ef-asc-1",
    "level": 2,
    "competency": "Educación física · Actividad física y salud (control de la intensidad)",
    "context": "Un docente de grado 10 planea una unidad de ocho semanas para mejorar la resistencia aeróbica de 34 estudiantes. Varios estudiantes dicen que no hacen actividad física fuera del colegio. La institución no tiene pulsómetros.",
    "prompt": "Para controlar la intensidad de una carrera continua moderada sin pulsómetros, el docente debe",
    "options": [
      "pedir que corran lo más rápido posible durante 20 minutos, para que todos lleguen al máximo esfuerzo.",
      "usar la prueba del habla: correr a un ritmo que permita hablar en frases cortas, pero no cantar.",
      "fijar para todo el grupo el ritmo del estudiante más rápido, para que los demás aprendan a seguirlo.",
      "aplicar a todos la misma distancia y el mismo tiempo, sin observar cómo responde cada estudiante al esfuerzo."
    ],
    "correct": 1,
    "explanation": "La prueba del habla es un indicador práctico de intensidad moderada que cada estudiante puede aplicar. A propone una intensidad máxima que no se sostiene 20 minutos. C ignora las diferencias individuales. D aplica la misma carga a todos y no controla la intensidad individual.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Actividad física y salud»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-2",
    "level": 2,
    "competency": "Educación física · Actividad física y salud (valoración de la condición física)",
    "context": "Un docente de grado 10 planea una unidad de ocho semanas para mejorar la resistencia aeróbica de 34 estudiantes. Varios estudiantes dicen que no hacen actividad física fuera del colegio. La institución no tiene pulsómetros.",
    "prompt": "Para estimar la capacidad aeróbica inicial del grupo con pocos recursos, la prueba más pertinente es",
    "options": [
      "el salto horizontal sin impulso, medido con una cinta métrica en el patio.",
      "la flexión de tronco en posición sentada, con un cajón y una regla graduada.",
      "el lanzamiento de balón medicinal desde el pecho, registrando la distancia alcanzada.",
      "la carrera de ida y vuelta de 20 metros con señal sonora progresiva."
    ],
    "correct": 3,
    "explanation": "La carrera de ida y vuelta de 20 m es una prueba de campo de capacidad aeróbica que solo requiere un espacio plano y una grabación. A mide fuerza explosiva del tren inferior. B mide flexibilidad. C mide la fuerza del tren superior.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Actividad física y salud»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-3",
    "level": 2,
    "competency": "Educación física · Actividad física y salud (hábitos de vida activa)",
    "context": "Un docente de grado 10 planea una unidad de ocho semanas para mejorar la resistencia aeróbica de 34 estudiantes. Varios estudiantes dicen que no hacen actividad física fuera del colegio. La institución no tiene pulsómetros.",
    "prompt": "Un estudiante afirma que con las dos horas semanales de clase \"ya cumple\" con la actividad física que necesita. Según las directrices de la OMS (2020) para niños y adolescentes de 5 a 17 años, el docente debe explicarle que la recomendación es",
    "options": [
      "hacer 30 minutos diarios de actividad ligera, como caminar despacio, sin necesidad de actividades de fortalecimiento muscular.",
      "acumular en promedio 60 minutos diarios de actividad moderada a vigorosa, sobre todo aeróbica, y fortalecer músculos y huesos al menos tres días por semana.",
      "realizar 150 minutos semanales de actividad moderada, repartidos en tres o más días, que es la misma meta que la OMS fija para los adultos.",
      "asistir con regularidad a las dos horas semanales de educación física del colegio, porque esas clases, por sí solas, ya cubren toda la recomendación diaria."
    ],
    "correct": 1,
    "explanation": "B corresponde a la recomendación de la OMS para ese grupo de edad. C es la recomendación para adultos. D es falsa: dos horas semanales no alcanzan el promedio diario recomendado. A subestima la intensidad recomendada y omite el fortalecimiento.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Actividad física y salud»; Organización Mundial de la Salud (2020). Directrices sobre actividad física y hábitos sedentarios (niños y adolescentes de 5 a 17 años).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-4",
    "level": 2,
    "competency": "Educación física · Actividad física y salud (principios de individualidad y recuperación)",
    "context": "Un docente de grado 10 planea una unidad de ocho semanas para mejorar la resistencia aeróbica de 34 estudiantes. Varios estudiantes dicen que no hacen actividad física fuera del colegio. La institución no tiene pulsómetros.",
    "prompt": "En la semana 4, la mayoría del grupo mejora, pero cinco estudiantes no avanzan y muestran fatiga alta en cada sesión. La decisión más adecuada es",
    "options": [
      "aumentar la carga de esas cinco personas en las próximas sesiones para que alcancen pronto al resto del grupo.",
      "retirarlos de la práctica física mientras se recuperan y asignarles un trabajo escrito sobre resistencia aeróbica.",
      "ajustar a cada uno el volumen y la intensidad y revisar con ellos el descanso, la hidratación y la recuperación.",
      "mantener la misma carga para todo el grupo y esperar a que los cinco estudiantes se adapten solos con el tiempo."
    ],
    "correct": 2,
    "explanation": "La respuesta al entrenamiento es individual y la fatiga persistente indica una recuperación insuficiente. A aumenta el riesgo de sobrecarga. B los priva del aprendizaje del área. D desconoce la señal de fatiga persistente.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Actividad física y salud»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-5",
    "level": 2,
    "competency": "Educación física · Motriz (aprendizaje motor)",
    "context": "Una docente de grado 6 inicia la enseñanza del saque por abajo en voleibol. La mayoría de los estudiantes nunca ha practicado este deporte.",
    "prompt": "En la fase inicial del aprendizaje motor, la intervención más adecuada es",
    "options": [
      "dar pocas indicaciones clave, hacer una demostración y ofrecer mucha práctica con retroalimentación sencilla y frecuente.",
      "explicar con detalle todos los aspectos biomecánicos del gesto (ángulos, palancas y fuerzas) antes de que los estudiantes empiecen a practicarlo.",
      "organizar de inmediato un partido con el reglamento oficial, para que aprendan el saque en situación real de juego.",
      "pedir que practiquen el saque solos, sin demostración ni retroalimentación, para que descubran el gesto por ensayo y error."
    ],
    "correct": 0,
    "explanation": "En la fase inicial (cognitiva, según el modelo de Fitts y Posner) el aprendiz tiene poca capacidad para procesar información. Por eso conviene dar pocas claves, mostrar el gesto y practicar mucho. B sobrecarga la atención. C exige una ejecución que el estudiante aún no domina. D deja al aprendiz sin referencias justo cuando más las necesita.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Corporeidad, percepción y motricidad»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); modelo de fases del aprendizaje motor de Fitts y Posner.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-6",
    "level": 2,
    "competency": "Educación física · Motriz (retroalimentación)",
    "context": "Una docente de grado 6 inicia la enseñanza del saque por abajo en voleibol. La mayoría de los estudiantes nunca ha practicado este deporte.",
    "prompt": "Un estudiante no logra pasar el balón por encima de la red. La docente le dice: \"Golpeaste con el brazo flexionado; extiéndelo y golpea con la base de la mano\". Esta retroalimentación es de tipo",
    "options": [
      "conocimiento de los resultados, porque le informa si el balón pasa la red.",
      "conocimiento de la ejecución, porque le informa sobre el patrón del movimiento.",
      "intrínseca, porque proviene de las sensaciones del propio estudiante.",
      "evaluativa, porque le asigna una calificación al saque que el estudiante acaba de realizar."
    ],
    "correct": 1,
    "explanation": "La docente describe cómo se movió el estudiante y cómo corregirlo, y eso es conocimiento de la ejecución. A se refiere al efecto del movimiento. C no proviene del docente. D la docente no califica: describe el movimiento.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Corporeidad, percepción y motricidad»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); modelo de fases del aprendizaje motor de Fitts y Posner.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-7",
    "level": 2,
    "competency": "Educación física · Motriz (organización de la práctica)",
    "context": "Una docente de grado 6 inicia la enseñanza del saque por abajo en voleibol. La mayoría de los estudiantes nunca ha practicado este deporte.",
    "prompt": "Cuando el grupo ya domina el gesto básico, la organización de la práctica que más favorece su uso en el juego es",
    "options": [
      "repetir 50 saques desde la misma distancia, sin cambiar la tarea.",
      "dejar el saque y pasar de inmediato a otros fundamentos del voleibol.",
      "practicar el saque solo con la mano dominante y siempre hacia la misma zona.",
      "variar las distancias, las direcciones y los objetivos del saque."
    ],
    "correct": 3,
    "explanation": "La práctica variable obliga a ajustar el gesto a condiciones cambiantes, como ocurre en el juego. A sirve en el inicio, pero transfiere poco al juego. B interrumpe el aprendizaje antes de consolidarlo. C mantiene una práctica constante que transfiere poco al juego.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Corporeidad, percepción y motricidad»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); modelo de fases del aprendizaje motor de Fitts y Posner.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-8",
    "level": 2,
    "competency": "Educación física · Motriz (retroalimentación)",
    "context": "Una docente de grado 6 inicia la enseñanza del saque por abajo en voleibol. La mayoría de los estudiantes nunca ha practicado este deporte.",
    "prompt": "Con el avance de la unidad, la docente reduce poco a poco la frecuencia de su retroalimentación. Esta decisión se justifica porque",
    "options": [
      "evita que el estudiante dependa de la información externa y lo lleva a valorar su propia ejecución.",
      "disminuye la carga de trabajo de la docente, que debe atender a muchos estudiantes en cada clase.",
      "la retroalimentación externa pierde valor en todas las fases del aprendizaje motor, también en la inicial.",
      "los estudiantes ya no cometen errores en esta etapa y la retroalimentación deja de ser necesaria."
    ],
    "correct": 0,
    "explanation": "Retirar de forma gradual la ayuda externa promueve la autorregulación. B no es un criterio didáctico. C es falsa: la retroalimentación es clave en la fase inicial. D los errores no desaparecen; la ayuda se retira para promover la autonomía.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Corporeidad, percepción y motricidad»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); modelo de fases del aprendizaje motor de Fitts y Posner.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-9",
    "level": 2,
    "competency": "Educación física · Motriz (coordinación)",
    "context": "Un docente de grado 2 observa que muchos niños pierden el equilibrio al saltar en un pie y que les cuesta atrapar pelotas.",
    "prompt": "Una tarea que desarrolla la coordinación óculo-manual es",
    "options": [
      "saltar en un pie sobre una línea marcada en el piso, alternando el pie de apoyo.",
      "mantener el equilibrio sobre una banca baja con los brazos extendidos, sin moverse.",
      "lanzar una pelota blanda contra la pared y atraparla, variando la distancia.",
      "correr en zigzag entre conos, cambiando de dirección al escuchar una señal."
    ],
    "correct": 2,
    "explanation": "Lanzar y atrapar exige ajustar la mano a la información visual del objeto. A trabaja el equilibrio dinámico. D trabaja la coordinación dinámica general y la agilidad. B trabaja el equilibrio estático.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Corporeidad, percepción y motricidad»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-10",
    "level": 2,
    "competency": "Educación física · Motriz (equilibrio)",
    "context": "Un docente de grado 2 observa que muchos niños pierden el equilibrio al saltar en un pie y que les cuesta atrapar pelotas.",
    "prompt": "La progresión más adecuada para desarrollar el equilibrio es pasar",
    "options": [
      "de dos apoyos a uno, de una base amplia a una reducida, de ojos abiertos a ojos cerrados y de lo estático a lo dinámico.",
      "directamente a desplazarse sobre una viga alta, porque un desafío grande motiva más a los niños de grado 2.",
      "de tareas dinámicas con ojos cerrados a tareas estáticas con ojos abiertos, para empezar por lo más exigente y terminar por lo más fácil.",
      "de ejercicios en grupo a ejercicios individuales, sin cambiar la base de apoyo ni el uso de la vista."
    ],
    "correct": 0,
    "explanation": "La progresión aumenta la dificultad paso a paso y cuida la seguridad. B expone a los niños a caídas sin preparación. C invierte la secuencia. D no modifica las variables que regulan la dificultad del equilibrio.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Corporeidad, percepción y motricidad»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-11",
    "level": 2,
    "competency": "Educación física · Motriz (adaptación de la tarea)",
    "context": "Un docente de grado 2 observa que muchos niños pierden el equilibrio al saltar en un pie y que les cuesta atrapar pelotas.",
    "prompt": "Al intentar atrapar, una niña cierra los ojos y se gira. El ajuste más pertinente es",
    "options": [
      "usar pelotas más pequeñas, duras y rápidas para que se acostumbre pronto a reaccionar sin miedo cuando el balón se acerca.",
      "pedirle que observe a sus compañeros sin participar, hasta que se sienta lista para intentarlo.",
      "insistir en que mantenga los ojos abiertos y repetir la misma tarea hasta que atrape, sin cambiar el material.",
      "usar objetos más grandes, blandos y lentos, como globos o pelotas de espuma, y reducir la distancia."
    ],
    "correct": 3,
    "explanation": "Los objetos lentos y blandos dan tiempo de reacción y quitan el miedo al golpe. A aumenta la dificultad y el temor. B la deja sin práctica. C no ajusta la tarea al temor de la niña.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Corporeidad, percepción y motricidad»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-12",
    "level": 2,
    "competency": "Educación física · Motriz (evaluación del desempeño)",
    "context": "Un docente de grado 2 observa que muchos niños pierden el equilibrio al saltar en un pie y que les cuesta atrapar pelotas.",
    "prompt": "Para valorar el progreso de la coordinación en grado 2, lo más coherente es",
    "options": [
      "comparar los resultados de cada niño con una tabla de referencia por edad y asignarle una nota numérica.",
      "observar en varios momentos con una lista de cotejo (mira la pelota, extiende los brazos, amortigua la recepción).",
      "evaluar solo si el niño atrapa diez pelotas de diez en una prueba única al final del periodo.",
      "aplicar una prueba escrita sobre las partes del cuerpo que intervienen al lanzar y atrapar un objeto."
    ],
    "correct": 1,
    "explanation": "La observación sistemática con criterios muestra cómo cambia el patrón de movimiento en el tiempo. A clasifica al niño sin describir su proceso. C reduce el aprendizaje a un resultado único. D evalúa un saber verbal y no el desempeño motor.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Corporeidad, percepción y motricidad»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); Decreto 1290 de 2009 (evaluación del aprendizaje).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-13",
    "level": 2,
    "competency": "Educación física · Expresiva corporal (clima de aula)",
    "context": "Una docente de grado 8 propone crear escenas sin palabras sobre situaciones de la vida escolar. Algunos estudiantes se ríen y otros se niegan a participar por vergüenza.",
    "prompt": "Para disminuir la inhibición del grupo, la docente debe",
    "options": [
      "empezar con juegos de desinhibición grupales y progresivos, en los que todos participan al mismo tiempo y sin público.",
      "pedir presentaciones individuales frente a todo el curso desde la primera sesión, para que cada estudiante pierda el miedo cuanto antes.",
      "poner una nota baja a quien no participe, para que el grupo entienda que la expresión es obligatoria.",
      "explicar la teoría de la expresión corporal durante varias sesiones antes de pedir cualquier movimiento al grupo."
    ],
    "correct": 0,
    "explanation": "El trabajo simultáneo y progresivo reduce la exposición y da confianza. B aumenta la ansiedad. C castiga sin resolver la causa. D posterga la vivencia corporal que reduce la inhibición.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Expresión y comunicación corporal»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-14",
    "level": 2,
    "competency": "Educación física · Expresiva corporal (lenguaje corporal)",
    "context": "Una docente de grado 8 propone crear escenas sin palabras sobre situaciones de la vida escolar. Algunos estudiantes se ríen y otros se niegan a participar por vergüenza.",
    "prompt": "Un elemento propio de la comunicación no verbal que la docente debe trabajar es",
    "options": [
      "la ortografía y la redacción del guion escrito que acompaña la escena.",
      "la memorización exacta de diálogos largos para la presentación final.",
      "la entonación y el volumen de la voz al recitar el texto de la escena.",
      "el gesto, la mirada, la postura, el uso del espacio y el ritmo corporal."
    ],
    "correct": 3,
    "explanation": "Estos son los recursos con los que el cuerpo comunica. A y B son propios de la expresión verbal y escrita. C corresponde a la expresión oral.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Expresión y comunicación corporal»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-15",
    "level": 2,
    "competency": "Educación física · Expresiva corporal (creación)",
    "context": "Una docente de grado 8 propone crear escenas sin palabras sobre situaciones de la vida escolar. Algunos estudiantes se ríen y otros se niegan a participar por vergüenza.",
    "prompt": "Un grupo presenta una escena con movimientos copiados de un video viral, sin relación con la situación asignada. La respuesta más formativa es",
    "options": [
      "aceptar la presentación tal como está, porque lo importante en esta unidad es que el grupo se mueva.",
      "felicitar al grupo por la coreografía y pedirle que la presente otra vez en el acto cívico, tal como está.",
      "preguntar al grupo qué quería comunicar y orientarlo para rehacer la escena con movimientos propios ligados a la situación.",
      "anular la presentación y pedir al grupo que repita toda la tarea, desde cero y sin orientaciones, en la siguiente clase de la semana."
    ],
    "correct": 2,
    "explanation": "La pregunta lleva al grupo a pensar en la intención comunicativa y conserva el proceso creativo. A renuncia al propósito de la tarea. D sanciona sin enseñar. B refuerza la copia sin relación con la tarea.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Expresión y comunicación corporal»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-16",
    "level": 2,
    "competency": "Educación física · Expresiva corporal (evaluación)",
    "context": "Una docente de grado 8 propone crear escenas sin palabras sobre situaciones de la vida escolar. Algunos estudiantes se ríen y otros se niegan a participar por vergüenza.",
    "prompt": "Un criterio de evaluación coherente con la competencia expresiva corporal es",
    "options": [
      "la cantidad y la dificultad de las acrobacias que el grupo incluye en la secuencia.",
      "la calidad del vestuario, el maquillaje y los elementos de escenografía que usa el grupo en escena.",
      "la claridad con que la secuencia comunica una idea o emoción y la creatividad de la composición.",
      "la exactitud con que el grupo reproduce los pasos de una coreografía de moda en redes sociales."
    ],
    "correct": 2,
    "explanation": "El criterio evalúa la comunicación con el cuerpo, que es el núcleo de esta competencia. A premia una destreza ajena al propósito. B no evalúa un desempeño corporal. D premia la copia y no la creación.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Expresión y comunicación corporal»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); Decreto 1290 de 2009 (evaluación del aprendizaje).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-17",
    "level": 2,
    "competency": "Educación física · Motriz (juego y deporte)",
    "context": "En grado 9 los estudiantes hacen bien los ejercicios técnicos de baloncesto, pero en el juego todos se amontonan alrededor del balón. El docente decide aplicar un modelo de enseñanza comprensiva del deporte.",
    "prompt": "La tarea más coherente con ese modelo es",
    "options": [
      "un juego de 3 contra 3 en media cancha con la regla de dar tres pases antes de lanzar, seguido de preguntas sobre la ocupación del espacio.",
      "treinta minutos de series de drible en línea recta, con cambio de mano, control de la mirada y aumento de la velocidad.",
      "un partido de 5 contra 5 con el reglamento oficial completo, sin pausas ni preguntas, para que el grupo juegue y compita como en un torneo intercolegial.",
      "una charla con video sobre las reglas del baloncesto y la historia del deporte, antes de cualquier práctica en la cancha."
    ],
    "correct": 0,
    "explanation": "La enseñanza comprensiva parte de juegos modificados que exponen el problema táctico y usa preguntas para comprenderlo. B aísla la técnica del juego. C no modifica el juego ni promueve la reflexión. D no plantea problemas tácticos en situación de juego.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Prácticas recreativas y deportivas»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); enseñanza comprensiva del deporte.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-18",
    "level": 2,
    "competency": "Educación física · Motriz (táctica)",
    "context": "En grado 9 los estudiantes hacen bien los ejercicios técnicos de baloncesto, pero en el juego todos se amontonan alrededor del balón. El docente decide aplicar un modelo de enseñanza comprensiva del deporte.",
    "prompt": "La pregunta del docente que más promueve la comprensión táctica es",
    "options": [
      "“¿Cuántos puntos anotaste en total durante este partido con tu equipo de hoy?”",
      "\"¿Dónde debes ubicarte cuando tu compañero tiene el balón y un defensor lo presiona?\"",
      "“¿Por qué no lanzaste con la mano derecha, como practicamos la clase pasada?”",
      "“¿Quién fue el jugador que más se esforzó hoy en tu equipo durante el partido?”"
    ],
    "correct": 1,
    "explanation": "La pregunta B obliga a analizar una decisión de juego sin balón. A solo pregunta por el resultado. C se centra en la técnica. D valora el esfuerzo y no la decisión táctica.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Prácticas recreativas y deportivas»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); enseñanza comprensiva del deporte.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-19",
    "level": 2,
    "competency": "Educación física · Motriz (lógica interna de las prácticas)",
    "context": "En grado 9 los estudiantes hacen bien los ejercicios técnicos de baloncesto, pero en el juego todos se amontonan alrededor del balón. El docente decide aplicar un modelo de enseñanza comprensiva del deporte.",
    "prompt": "Según la praxiología motriz de Parlebas, el baloncesto es una práctica",
    "options": [
      "psicomotriz en un medio estable.",
      "sociomotriz de cooperación sin oposición.",
      "sociomotriz de oposición sin cooperación.",
      "sociomotriz de cooperación y oposición."
    ],
    "correct": 3,
    "explanation": "En el baloncesto hay compañeros con quienes cooperar y adversarios a quienes oponerse. A describe prácticas individuales sin interacción. B describe prácticas sin adversario. C describe los duelos individuales, sin compañeros.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Prácticas recreativas y deportivas»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); praxiología motriz de Parlebas.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-20",
    "level": 2,
    "competency": "Educación física · Motriz (modificación de reglas)",
    "context": "En grado 9 los estudiantes hacen bien los ejercicios técnicos de baloncesto, pero en el juego todos se amontonan alrededor del balón. El docente decide aplicar un modelo de enseñanza comprensiva del deporte.",
    "prompt": "Un estudiante con alto nivel técnico juega solo y no pasa el balón. La modificación más pertinente es",
    "options": [
      "pedirle que juegue con el equipo contrario para equilibrar el marcador del partido.",
      "establecer que todos los jugadores del equipo toquen el balón antes de lanzar.",
      "sacarlo del juego por individualista hasta que entienda que debe pasar el balón.",
      "mantener el juego igual, porque su equipo gana y así el grupo sigue motivado."
    ],
    "correct": 1,
    "explanation": "Cambiar la regla transforma la lógica del juego y obliga a cooperar sin excluir a nadie. C lo excluye sin enseñarle. D refuerza la conducta. A no cambia su forma individual de jugar.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Prácticas recreativas y deportivas»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); enseñanza comprensiva del deporte.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-21",
    "level": 3,
    "competency": "Educación física · Actividad física y salud (primeros auxilios)",
    "context": "Durante un juego de relevos en grado 7, un estudiante se tuerce el tobillo, que se inflama, y no puede apoyar el pie. En otra fila, una estudiante se golpea la cabeza contra un poste; está consciente, pero dice que se siente mareada.",
    "prompt": "Ante la lesión del tobillo, la acción inicial más adecuada es",
    "options": [
      "masajear el tobillo con fuerza y pedirle que siga caminando un rato por la cancha para que la articulación “no se enfríe” y pueda volver a la carrera.",
      "darle agua con azúcar, pedirle que se siente un momento y, si no le duele mucho, dejarlo volver a la carrera de relevos.",
      "suspender la actividad, dejar el tobillo en reposo y elevado, aplicar frío envuelto en tela, activar el protocolo y avisar a la familia.",
      "aplicar calor en la zona y vendar el tobillo muy apretado para que pueda terminar el juego de relevos."
    ],
    "correct": 2,
    "explanation": "El reposo, el frío protegido y la elevación limitan la inflamación, y el protocolo asegura la atención. A puede agravar la lesión. El calor y el vendaje apretado de D aumentan la inflamación y comprometen la circulación. B no protege la lesión ni activa el protocolo.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Actividad física y salud»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-22",
    "level": 3,
    "competency": "Educación física · Actividad física y salud (primeros auxilios)",
    "context": "Durante un juego de relevos en grado 7, un estudiante se tuerce el tobillo, que se inflama, y no puede apoyar el pie. En otra fila, una estudiante se golpea la cabeza contra un poste; está consciente, pero dice que se siente mareada.",
    "prompt": "La estudiante que se golpeó la cabeza pide volver al juego. La decisión correcta es",
    "options": [
      "dejarla volver al juego si después de cinco minutos de descanso dice que ya se siente mejor.",
      "darle un analgésico para el dolor de cabeza y dejarla sentada en la banca hasta que termine la clase.",
      "llevarla sola a la portería para que espere allí a la familia mientras el docente continúa con la clase.",
      "no dejarla volver ese día, mantenerla acompañada y en observación, activar el protocolo y remitirla a valoración."
    ],
    "correct": 3,
    "explanation": "El mareo después de un golpe en la cabeza puede indicar una conmoción, que exige retirarla de la actividad y una valoración profesional. A la expone a un segundo golpe. B implica que el docente suministre medicamentos, algo que no le corresponde. C la deja sin acompañamiento ni observación.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Actividad física y salud»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-23",
    "level": 3,
    "competency": "Educación física · Actividad física y salud (prevención)",
    "context": "Durante un juego de relevos en grado 7, un estudiante se tuerce el tobillo, que se inflama, y no puede apoyar el pie. En otra fila, una estudiante se golpea la cabeza contra un poste; está consciente, pero dice que se siente mareada.",
    "prompt": "Después del incidente, la medida preventiva más pertinente es",
    "options": [
      "revisar el espacio (postes protegidos, superficie), definir zonas de seguridad y enseñar al grupo a identificar riesgos y cuidar al otro.",
      "eliminar los juegos de relevos y de velocidad del plan de área, para que no vuelva a ocurrir un accidente en clase.",
      "pedir a las familias que firmen una exoneración de responsabilidad antes de que sus hijos participen en las actividades físicas del área durante el año.",
      "reforzar con el grupo la indicación de correr más despacio, sin revisar el espacio ni proteger los postes del patio."
    ],
    "correct": 0,
    "explanation": "Prevenir exige controlar el entorno y formar en el autocuidado. B elimina un contenido valioso sin resolver el riesgo. C no previene nada y no traslada al estudiante el deber de cuidado de la institución. D no controla los riesgos del entorno.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Actividad física y salud»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-24",
    "level": 3,
    "competency": "Educación física · Axiológica corporal",
    "context": "Durante un juego de relevos en grado 7, un estudiante se tuerce el tobillo, que se inflama, y no puede apoyar el pie. En otra fila, una estudiante se golpea la cabeza contra un poste; está consciente, pero dice que se siente mareada.",
    "prompt": "Para desarrollar la competencia axiológica corporal a partir de lo ocurrido, el docente debe",
    "options": [
      "sancionar al estudiante que provocó el choque, sin conversar con el grupo, para que todos aprendan la lección y no se repita el incidente.",
      "pedir a los estudiantes que escriban una plana sobre el cuidado en clase y la entreguen al día siguiente.",
      "propiciar una reflexión grupal sobre el cuidado de sí y del otro y acordar con el grupo reglas de juego seguras.",
      "evitar hablar del tema en clase para no asustar al grupo y continuar con la planeación prevista."
    ],
    "correct": 2,
    "explanation": "La reflexión y la construcción de acuerdos convierten el incidente en una oportunidad de formación en valores y cuidado. A sanciona sin formar. D pierde la oportunidad formativa. B es una tarea mecánica, sin reflexión ni acuerdos.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022): competencia axiológica corporal (cuidado de sí y del otro); Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-25",
    "level": 3,
    "competency": "Educación física · Didáctica (estilos de enseñanza)",
    "context": "Un docente de grado 5 enseña el rollo adelante a 38 estudiantes. Dispone de una colchoneta por cada cuatro estudiantes.",
    "prompt": "El docente organiza parejas: uno ejecuta el rollo y el otro observa con una hoja de criterios y le da retroalimentación; luego cambian de rol. Este estilo de enseñanza es el",
    "options": [
      "mando directo.",
      "autoevaluación.",
      "recíproco.",
      "de producción divergente."
    ],
    "correct": 2,
    "explanation": "En el estilo recíproco un estudiante observa y retroalimenta a otro con criterios dados por el docente. En A el docente decide y señala cada ejecución. En D el estudiante crea respuestas propias a un problema. B en ella cada estudiante valora su propia ejecución.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022); Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); espectro de estilos de enseñanza de Mosston.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-26",
    "level": 3,
    "competency": "Educación física · Didáctica (estilos de enseñanza)",
    "context": "Un docente de grado 5 enseña el rollo adelante a 38 estudiantes. Dispone de una colchoneta por cada cuatro estudiantes.",
    "prompt": "Para que cada estudiante elija su nivel de dificultad (plano inclinado, colchoneta plana, desde cuclillas o desde de pie), el estilo más adecuado es el",
    "options": [
      "mando directo.",
      "de asignación de tareas.",
      "de descubrimiento guiado.",
      "de inclusión."
    ],
    "correct": 3,
    "explanation": "El estilo de inclusión ofrece varios niveles de una misma tarea y el estudiante elige por dónde entrar. A y B fijan la misma tarea para todos. C conduce con preguntas hacia una única respuesta.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022); Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); espectro de estilos de enseñanza de Mosston.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-27",
    "level": 3,
    "competency": "Educación física · Didáctica (estilos de enseñanza)",
    "context": "Un docente de grado 5 enseña el rollo adelante a 38 estudiantes. Dispone de una colchoneta por cada cuatro estudiantes.",
    "prompt": "El uso del mando directo es pertinente cuando",
    "options": [
      "la tarea implica un riesgo y se requiere controlar con precisión una ejecución simultánea.",
      "se necesita mantener la disciplina y el orden del grupo en cualquier clase del área.",
      "nunca, porque es un estilo tradicional que ya no se debe usar en ninguna clase.",
      "los estudiantes deben crear respuestas propias y variadas a un problema de movimiento."
    ],
    "correct": 0,
    "explanation": "Ningún estilo es bueno o malo en sí mismo; se elige según el propósito y la situación. B lo usa como control de conducta y no como estrategia de aprendizaje. C descarta un estilo útil sin analizar el contexto. D eso corresponde a la producción divergente.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022); Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); espectro de estilos de enseñanza de Mosston.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-28",
    "level": 3,
    "competency": "Educación física · Didáctica (estilos de enseñanza)",
    "context": "Un docente de grado 5 enseña el rollo adelante a 38 estudiantes. Dispone de una colchoneta por cada cuatro estudiantes.",
    "prompt": "El docente plantea: \"Encuentren tres formas de desplazarse sobre la colchoneta sin usar los pies\". Este planteamiento corresponde al estilo",
    "options": [
      "de enseñanza recíproca.",
      "de mando directo del docente.",
      "de asignación de tareas.",
      "de producción divergente."
    ],
    "correct": 3,
    "explanation": "El problema admite muchas soluciones y el estudiante las produce. A exige criterios fijos para observar. B no deja decisiones al estudiante. C distribuye tareas fijas que el estudiante ejecuta a su ritmo.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022); Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); espectro de estilos de enseñanza de Mosston.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-29",
    "level": 3,
    "competency": "Educación física · Evaluación del aprendizaje",
    "context": "En grado 11, cada estudiante diseña y ejecuta durante seis semanas un plan personal de acondicionamiento físico.",
    "prompt": "El instrumento más pertinente para valorar el plan y su ejecución por niveles de desempeño es",
    "options": [
      "una rúbrica analítica con criterios y niveles descritos, que los estudiantes conocen desde el inicio.",
      "la lista de asistencia de todas las sesiones en que el estudiante ejecutó y registró su plan personal de acondicionamiento.",
      "un examen de selección múltiple sobre los reglamentos de los deportes vistos en el año.",
      "una prueba única de 1000 metros al final de la unidad, calificada solo por el tiempo."
    ],
    "correct": 0,
    "explanation": "La rúbrica describe qué se espera en cada nivel y orienta al estudiante antes y durante el proceso. B no evalúa desempeños. C evalúa otro contenido. D mide un resultado puntual y no el plan.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022): evaluación formativa, procesual y multidimensional; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); Decreto 1290 de 2009 (evaluación del aprendizaje).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-30",
    "level": 3,
    "competency": "Educación física · Evaluación del aprendizaje",
    "context": "En grado 11, cada estudiante diseña y ejecuta durante seis semanas un plan personal de acondicionamiento físico.",
    "prompt": "La evaluación diagnóstica de esta unidad debe hacerse",
    "options": [
      "al final de la unidad, para definir la nota de cada estudiante en el boletín del periodo.",
      "al inicio, para conocer la condición, los saberes y los hábitos del grupo y ajustar la planeación.",
      "solo con los estudiantes que tuvieron bajo desempeño en la unidad anterior del área.",
      "a mitad de la unidad, para comprobar si el grupo cumplió con lo que se había planeado."
    ],
    "correct": 1,
    "explanation": "La evaluación diagnóstica orienta la planeación desde el comienzo. A describe la evaluación sumativa. C deja sin información al resto del grupo. D eso es seguimiento, no diagnóstico.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022): evaluación formativa, procesual y multidimensional; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); Decreto 1290 de 2009 (evaluación del aprendizaje).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-31",
    "level": 3,
    "competency": "Educación física · Evaluación del aprendizaje",
    "context": "En grado 11, cada estudiante diseña y ejecuta durante seis semanas un plan personal de acondicionamiento físico.",
    "prompt": "Una coevaluación bien implementada en esta unidad consiste en que",
    "options": [
      "los compañeros pongan la nota final del plan sin criterios previos, según su opinión sobre el trabajo del otro.",
      "el docente evalúe a cada estudiante en público, frente al grupo, para que todos aprendan de los errores de los demás.",
      "cada estudiante se ponga a sí mismo la nota que considere justa, sin usar la rúbrica ni conocer los criterios.",
      "en parejas, cada estudiante use los criterios de la rúbrica para valorar el plan del compañero y le dé sugerencias justificadas."
    ],
    "correct": 3,
    "explanation": "La coevaluación con criterios compartidos desarrolla el juicio y la responsabilidad. A no tiene criterios y delega una decisión que corresponde al docente. B es heteroevaluación y expone al estudiante. C es una autoevaluación sin criterios.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022): evaluación formativa, procesual y multidimensional; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); Decreto 1290 de 2009 (evaluación del aprendizaje).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-32",
    "level": 3,
    "competency": "Educación física · Evaluación del aprendizaje (retroalimentación)",
    "context": "En grado 11, cada estudiante diseña y ejecuta durante seis semanas un plan personal de acondicionamiento físico.",
    "prompt": "La retroalimentación más útil sobre el plan de un estudiante es",
    "options": [
      "“Incluiste calentamiento y vuelta a la calma; ahora define cuántas sesiones harás por semana y cómo subirás la carga desde la semana 3”.",
      "“Buen trabajo, se nota que te esforzaste mucho en este plan; sigue así y seguro te irá muy bien en la unidad”.",
      "“3,5. Revisa el plan otra vez antes de la próxima clase y entrégalo de nuevo a tiempo, completo y sin errores de presentación”.",
      "“Tu plan está incompleto. Hazlo de nuevo siguiendo el ejemplo del compañero que sacó la mejor nota del curso en esta unidad”."
    ],
    "correct": 0,
    "explanation": "A reconoce lo logrado y señala qué hacer para mejorar. B y C no dicen al estudiante qué está bien ni qué debe cambiar. D no dice qué mejorar y compara al estudiante con otro.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022): evaluación formativa, procesual y multidimensional; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); Decreto 1290 de 2009 (evaluación del aprendizaje).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-33",
    "level": 3,
    "competency": "Educación física · Inclusión (marco normativo)",
    "context": "En un grupo de grado 4 hay un estudiante que se desplaza en silla de ruedas y tiene Plan Individual de Ajustes Razonables (PIAR). Además, la docente observa que un grupo de estudiantes se burla de manera repetida de otra compañera durante las clases.",
    "prompt": "Según el Decreto 1421 de 2017, compilado en el Decreto 1075 de 2015, el PIAR es",
    "options": [
      "un documento que exime al estudiante de las áreas con exigencia física, como educación física, mientras dure su condición de salud o discapacidad.",
      "el informe de notas que el docente entrega a la familia al final de cada periodo académico, con las observaciones del curso.",
      "la herramienta que registra los apoyos y ajustes razonables que requiere el estudiante, construida con docentes, familia y estudiante.",
      "el diagnóstico médico que emite la EPS y que la institución debe archivar en la hoja de vida del estudiante."
    ],
    "correct": 2,
    "explanation": "El PIAR organiza los ajustes razonables para el aprendizaje y la participación del estudiante. A contradice el propósito de inclusión. D confunde un soporte de salud con una herramienta pedagógica. B describe el boletín de calificaciones.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022): DUA y ajustes razonables; Decreto 1421 de 2017 (educación inclusiva y PIAR), compilado en el Decreto 1075 de 2015.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-34",
    "level": 3,
    "competency": "Educación física · Inclusión (corresponsabilidad)",
    "context": "En un grupo de grado 4 hay un estudiante que se desplaza en silla de ruedas y tiene Plan Individual de Ajustes Razonables (PIAR). Además, la docente observa que un grupo de estudiantes se burla de manera repetida de otra compañera durante las clases.",
    "prompt": "Frente al PIAR, la responsabilidad de la docente de educación física es",
    "options": [
      "esperar a que la familia decida qué actividades puede hacer el estudiante en la clase y seguir sus indicaciones sin modificarlas.",
      "hacer por su cuenta los ajustes que considere necesarios en la clase, sin registrarlos en ningún formato ni informarlos al equipo.",
      "participar en la elaboración y el seguimiento del PIAR y registrar los ajustes del área y su valoración con el equipo de apoyo y la familia.",
      "remitir al estudiante a la docente de apoyo para que ella planee y desarrolle sola todas sus clases de educación física."
    ],
    "correct": 2,
    "explanation": "Los docentes de aula participan en el diseño y el seguimiento del PIAR. A traslada a la familia una decisión pedagógica. B impide el seguimiento y la continuidad de los ajustes. D delega una responsabilidad que es compartida.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022): DUA y ajustes razonables; Decreto 1421 de 2017 (educación inclusiva y PIAR), compilado en el Decreto 1075 de 2015.",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-35",
    "level": 3,
    "competency": "Educación física · Convivencia escolar (Ley 1620 de 2013)",
    "context": "En un grupo de grado 4 hay un estudiante que se desplaza en silla de ruedas y tiene Plan Individual de Ajustes Razonables (PIAR). Además, la docente observa que un grupo de estudiantes se burla de manera repetida de otra compañera durante las clases.",
    "prompt": "Ante las burlas repetidas contra la compañera, la docente debe",
    "options": [
      "atender la situación, proteger a la estudiante, registrar lo ocurrido y activar la Ruta de Atención Integral según el manual de convivencia.",
      "castigar a los agresores con ejercicios físicos adicionales al final de cada clase, para que entiendan que no deben repetir las burlas.",
      "no intervenir, porque son bromas propias de la edad, y esperar a que los estudiantes involucrados lo resuelvan por su propia cuenta en el recreo.",
      "hablar con la estudiante afectada para que ignore las burlas y no le dé importancia a lo que digan sus compañeros."
    ],
    "correct": 0,
    "explanation": "La Ley 1620 de 2013 crea la Ruta de Atención Integral, que la institución desarrolla en su manual de convivencia. B usa el ejercicio como castigo y asocia la actividad física con algo negativo. C deja sin protección a la estudiante. D traslada la carga a la víctima y no activa la ruta.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022): DUA y ajustes razonables; Ley 1620 de 2013 (Sistema Nacional de Convivencia Escolar) y Decreto 1965 de 2013, compilado en el Decreto 1075 de 2015 (Ruta de Atención Integral).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-36",
    "level": 3,
    "competency": "Educación física · Convivencia escolar (prevención)",
    "context": "En un grupo de grado 4 hay un estudiante que se desplaza en silla de ruedas y tiene Plan Individual de Ajustes Razonables (PIAR). Además, la docente observa que un grupo de estudiantes se burla de manera repetida de otra compañera durante las clases.",
    "prompt": "Para prevenir estas situaciones desde el área, la estrategia más pertinente es",
    "options": [
      "eliminar los juegos de contacto del plan de área, para reducir las ocasiones en que los estudiantes se burlan unos de otros.",
      "diseñar juegos cooperativos con roles rotativos y acuerdos de convivencia construidos con el grupo, y reflexionar al cierre de cada clase.",
      "separar de forma permanente a los estudiantes por niveles de habilidad, para que cada grupo trabaje con compañeros parecidos.",
      "dar una charla única sobre el respeto al inicio del año y no volver a tratar el tema durante las clases del área."
    ],
    "correct": 1,
    "explanation": "La cooperación, la rotación de roles y los acuerdos construidos con el grupo fortalecen las relaciones. A elimina contenidos sin atender la causa. C puede reforzar la exclusión. D es una acción aislada que no transforma las relaciones.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022): DUA y ajustes razonables; Ley 1620 de 2013 (Sistema Nacional de Convivencia Escolar) y Decreto 1965 de 2013, compilado en el Decreto 1075 de 2015 (Ruta de Atención Integral).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-37",
    "level": 3,
    "competency": "Educación física · Planeación contextualizada",
    "context": "Una docente atiende una sede rural multigrado con 22 estudiantes de grados 1 a 5. No hay cancha; hay un potrero plano junto a la escuela. Las familias practican juegos tradicionales de la vereda.",
    "prompt": "La forma más pertinente de planear la clase es",
    "options": [
      "pedir a los estudiantes mayores que dirijan la clase de los menores mientras el docente atiende tareas administrativas de la sede.",
      "definir un tema común, como los juegos tradicionales de la vereda, con tareas diferenciadas por nivel y momentos de trabajo entre grados.",
      "aplicar a todos los estudiantes el plan de grado 5, porque es el grado más avanzado de la sede y los menores pueden seguirlo con ayuda de los mayores.",
      "trabajar con un solo grado cada día de la semana, mientras los estudiantes de los demás grados hacen actividades libres en el patio."
    ],
    "correct": 1,
    "explanation": "El tema común con tareas diferenciadas atiende a todos los grados al mismo tiempo y aprovecha la interacción entre edades. C desconoce el desarrollo de los más pequeños. D reduce el tiempo de clase de cada grado. A delega la enseñanza en los estudiantes.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Prácticas recreativas y deportivas»; Ley 115 de 1994, artículos 23 (educación física, recreación y deportes como área obligatoria) y 73 (PEI); Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-38",
    "level": 3,
    "competency": "Educación física · Uso de recursos del contexto",
    "context": "Una docente atiende una sede rural multigrado con 22 estudiantes de grados 1 a 5. No hay cancha; hay un potrero plano junto a la escuela. Las familias practican juegos tradicionales de la vereda.",
    "prompt": "Frente a la falta de escenarios y materiales, la decisión más adecuada es",
    "options": [
      "suspender las clases prácticas hasta que la sede cuente con una cancha adecuada y dar mientras tanto clases teóricas en el salón.",
      "pedir a las familias que compren balones reglamentarios, conos, aros y otros implementos deportivos para que la clase se pueda hacer como se debe.",
      "reemplazar las clases prácticas por videos de deportes que los estudiantes vean en el celular durante la hora de clase.",
      "construir materiales con los estudiantes, con elementos reciclables y del entorno, y adaptar los juegos al terreno, previa revisión de seguridad."
    ],
    "correct": 3,
    "explanation": "Adaptar los recursos del entorno garantiza el derecho a la clase y la vincula con el contexto. A niega la clase. B traslada un costo a las familias que no les corresponde. C renuncia a la práctica motriz.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Prácticas recreativas y deportivas»; Ley 115 de 1994, artículos 23 (educación física, recreación y deportes como área obligatoria) y 73 (PEI); Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-39",
    "level": 3,
    "competency": "Educación física · Dominio curricular e interacción con la comunidad",
    "context": "Una docente atiende una sede rural multigrado con 22 estudiantes de grados 1 a 5. No hay cancha; hay un potrero plano junto a la escuela. Las familias practican juegos tradicionales de la vereda.",
    "prompt": "Para integrar los juegos tradicionales de la vereda al plan de área, la docente debe",
    "options": [
      "usarlos solo como actividad recreativa de los viernes, sin propósito de aprendizaje, para que los estudiantes descansen de las otras clases.",
      "pedir a los estudiantes que investiguen los juegos en internet y los expongan en carteleras, sin practicarlos en clase ni consultar a la comunidad.",
      "incorporarlos como contenido con propósitos de aprendizaje (habilidades motrices, normas, identidad cultural), con aportes de los mayores, en el plan de área.",
      "reemplazar con ellos todos los contenidos del área durante el año, porque son los que mejor conocen y disfrutan los estudiantes de la vereda."
    ],
    "correct": 2,
    "explanation": "C convierte un saber de la comunidad en contenido con intención formativa y lo deja en el currículo institucional. A le quita valor pedagógico. D desequilibra el área. B omite la práctica y la fuente comunitaria.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Prácticas recreativas y deportivas»; Ley 115 de 1994, artículos 23 (educación física, recreación y deportes como área obligatoria) y 73 (PEI); Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  },
  {
    "id": "ef-asc-40",
    "level": 3,
    "competency": "Educación física · Evaluación del aprendizaje",
    "context": "Una docente atiende una sede rural multigrado con 22 estudiantes de grados 1 a 5. No hay cancha; hay un potrero plano junto a la escuela. Las familias practican juegos tradicionales de la vereda.",
    "prompt": "Para evaluar en el aula multigrado, lo más coherente es",
    "options": [
      "aplicar a todos los grados la misma prueba física y calificar con una sola tabla de rendimiento para toda la sede.",
      "definir criterios por grado, ligados a los desempeños esperados, y registrar los avances de cada estudiante con observación.",
      "poner una sola nota grupal para todos los estudiantes de la sede, según el desempeño general que el docente observó en la clase de ese día.",
      "evaluar a todos los estudiantes con los criterios del grado más alto, para mantener un mismo nivel de exigencia."
    ],
    "correct": 1,
    "explanation": "Los criterios por grado reconocen los distintos momentos de desarrollo. C no muestra el aprendizaje de cada estudiante. D pone en desventaja a los más pequeños. A desconoce las diferencias entre grados.",
    "reference": "Orientaciones curriculares para la Educación Física, Recreación y Deportes en educación básica y media (MEN, 2022), núcleo «Prácticas recreativas y deportivas»; Orientaciones pedagógicas para la Educación Física, Recreación y Deporte (MEN, Documento 15, 2010); Decreto 1290 de 2009 (evaluación del aprendizaje).",
    "documentId": "",
    "course": "/concursos/ascenso-reubicacion"
  }
];
