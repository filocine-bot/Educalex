import { PageTour, firstVisible, type TourStep } from "@/components/page-tour";

const card = (n: number) => () => document.querySelector(`#perfiles .h2-prof:nth-child(${n})`);

/** Recorrido de la portada: cada paso resalta una parte de la página principal. */
const steps: TourStep[] = [
  {
    title: "La barra de arriba",
    body: <p>Aquí están las secciones de la página: <strong>Mi preparación</strong> (tu perfil), <strong>Simulacros</strong>, <strong>Normatividad</strong>, <strong>Formación</strong>, <strong>Planes</strong> y <strong>Más</strong>. A la derecha: <strong>Escríbenos</strong> por WhatsApp, el robot de <strong>EducatIA</strong>, <strong>Ingresar</strong> e <strong>Inicio</strong>. En el celular, todo está en <strong>Menú</strong>.</p>,
    target: () => firstVisible(".institutional-bar .header-inner"),
  },
  {
    title: "Buscar y la segunda barra",
    body: <p>Con <strong>Buscar</strong> encuentras una norma, un curso o un tema con una palabra, por ejemplo «1290» o «convivencia». Al lado: <strong>¿Cómo funciona?</strong>, <strong>Nuestra Academia</strong>, <strong>Asesoría en investigación</strong>, <strong>Preguntas frecuentes</strong> y <strong>Contacto</strong>.</p>,
    target: () => firstVisible(".profile-bar-inner"),
  },
  {
    title: "Cómo funciona en 6 pasos",
    body: <p>El botón <strong>«Descubre cómo funciona»</strong> abre un video de un minuto y los pasos para empezar: prueba gratis, resultado, estructura de la prueba y pago.</p>,
    target: () => document.querySelector(".hiw"),
  },
  {
    title: "¿Cuál es tu objetivo profesional?",
    body: <p>Cuatro perfiles, cada uno con su botón <strong>«Prueba gratis»</strong>. Al tocarlo entras a la página del perfil y empieza la prueba de 10 preguntas. En los siguientes pasos ves qué trae cada perfil.</p>,
    target: () => document.querySelector("#perfiles"),
  },
  {
    title: "Ingreso a la carrera docente",
    body: <><p>Para licenciados y profesionales que aspiran a ser docentes. Sus temas:</p><ul>
      <li><strong>Componentes comunes:</strong> lectura crítica, razonamiento cuantitativo y competencias blandas.</li>
      <li><strong>Conocimientos disciplinares y competencias pedagógicas:</strong> enseñar, evaluar, incluir, y convivencia y contexto escolar.</li>
      <li><strong>Pruebas por área:</strong> matemáticas, lengua castellana, ciencias naturales, inglés y ciencias sociales.</li></ul></>,
    target: card(1),
  },
  {
    title: "Ascenso y reubicación",
    body: <><p>Para docentes del Decreto 1278 que quieren ascender o reubicarse. Sus temas:</p><ul>
      <li><strong>Prueba pedagógica escrita:</strong> práctica pedagógica, evaluación formativa, reflexión docente, inclusión y diversidad, y carrera y proceso.</li>
      <li><strong>Casos de aula por área:</strong> matemáticas, lengua castellana, ciencias naturales, inglés y ciencias sociales.</li></ul></>,
    target: card(2),
  },
  {
    title: "Concurso para coordinador",
    body: <><p>Liderazgo pedagógico, convivencia y gestión académica. Sus temas:</p><ul>
      <li><strong>Componentes comunes:</strong> lectura crítica, razonamiento cuantitativo y competencias blandas.</li>
      <li><strong>Funciones del cargo:</strong> gestión académica, acompañamiento e inclusión, gestión directiva y administrativa, y convivencia y mediación.</li></ul></>,
    target: card(3),
  },
  {
    title: "Concurso para rector",
    body: <><p>Dirección, gestión institucional y liderazgo educativo. Sus temas:</p><ul>
      <li><strong>Componentes comunes:</strong> lectura crítica, razonamiento cuantitativo y competencias blandas.</li>
      <li><strong>Funciones del cargo:</strong> gestión directiva, gestión administrativa y financiera, y gestión académica y convivencia.</li></ul></>,
    target: card(4),
  },
  {
    title: "Los ejes de preparación",
    body: <p>Los seis ejes que trabaja EDUCALEX: legislación educativa, competencias pedagógicas, gestión académica y administrativa, liderazgo, análisis de casos y simulacros.</p>,
    target: () => document.querySelector(".h2-ejes"),
  },
  {
    title: "EducatIA, el asistente con voz",
    body: <p>Pregúntale escribiendo o con tu voz y escucha la respuesta. Responde con la biblioteca de fuentes verificadas: Ley 115, Decreto 1278, Ley 1620, PIAR, Guía 34, SIEE y más.</p>,
    target: () => document.querySelector(".h2-ia"),
  },
  {
    title: "Todo para tu desarrollo profesional",
    body: <p>Accesos directos a la <strong>Escuela de Formación Docente</strong>, la <strong>Guía 34 y el PMI</strong>, la <strong>Legislación educativa</strong>, las <strong>Guías del MEN</strong>, la <strong>Bibliografía</strong>, los <strong>Videos educativos</strong> y los <strong>Simulacros</strong>.</p>,
    target: () => document.querySelector(".h2-tiles")?.closest("section") ?? null,
  },
  {
    title: "La fundadora",
    body: <p>Conoce quién creó EDUCALEX y por qué.</p>,
    target: () => document.querySelector(".h2-founder"),
  },
  {
    title: "Contacto",
    body: <p>WhatsApp, correo, Instagram, Facebook, el formulario de contacto y un <strong>código QR</strong> para compartir la página.</p>,
    target: () => document.querySelector("#contacto"),
  },
];

export function HomeTour() {
  return <PageTour steps={steps} buttonLabel="Recorrido por la página" label="Recorrido por la página principal" />;
}
