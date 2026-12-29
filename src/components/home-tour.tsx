import { PageTour, firstVisible, type TourStep } from "@/components/page-tour";
import { headerNavigation, institutionalLinks } from "@/lib/header-navigation";

/** Abre el menú desplegable de la barra de arriba que tiene ese nombre (en el celular, el botón «Menú»). */
const openMenu = (label: string) => () => {
  const desktop = Array.from(document.querySelectorAll<HTMLElement>(".desktop-nav button")).find(b => b.textContent?.trim().startsWith(label) && b.getClientRects().length > 0);
  const trigger = desktop ?? firstVisible(".mobile-menu-button") as HTMLElement | null;
  if (!trigger || trigger.getAttribute("aria-expanded") === "true") return;
  trigger.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, button: 0, pointerType: "mouse" }));
};
const openList = () => document.querySelector('[role="menu"][data-state="open"]');
const itemsOf = (label: string) => headerNavigation.find(i => i.label === label)?.children?.map(c => c.label) ?? [];
const join = (xs: string[]) => xs.length > 1 ? `${xs.slice(0, -1).join(", ")} y ${xs.at(-1)}` : xs.join("");

const card = (id: string) => () => document.querySelector(`#prog-${id}`);

/** Recorrido de la portada: cada paso resalta una parte de la página principal. */
const steps: TourStep[] = [
  {
    title: "La barra de arriba",
    body: <p>Aquí están las pestañas de la página: <strong>Mi preparación</strong>, <strong>Simulacros</strong>, <strong>Normatividad</strong>, <strong>Formación</strong>, <strong>Planes</strong> y <strong>Más</strong>. A la derecha: <strong>Escríbenos</strong> por WhatsApp, el robot de <strong>EducatIA</strong>, <strong>Ingresar</strong> e <strong>Inicio</strong>. En el celular, todo está en <strong>Menú</strong>. Ahora abrimos cada pestaña.</p>,
    target: () => firstVisible(".institutional-bar .header-inner"),
  },
  {
    title: "Pestaña «Mi preparación»",
    body: <p>Lleva a la ruta de cada perfil: {join(itemsOf("Mi preparación"))}. En cada una están la prueba gratis, la estructura de la prueba y los temas que se evalúan.</p>,
    before: openMenu("Mi preparación"),
    target: openList,
  },
  {
    title: "Pestaña «Simulacros»",
    body: <p>El simulacro de cada perfil: {join(itemsOf("Simulacros"))}. Ahí están la prueba gratis, el simulacro por componentes en bloques cortos de práctica y el simulacro con tiempo.</p>,
    before: openMenu("Simulacros"),
    target: openList,
  },
  {
    title: "Pestaña «Normatividad»",
    body: <ul>
      <li><strong>Legislación educativa:</strong> leyes, decretos y resoluciones; al tocar una norma se abre su resumen en organizador gráfico, con descarga en PDF y enlace a la fuente oficial.</li>
      <li><strong>Guías del MEN:</strong> guías y orientaciones del Ministerio de Educación.</li>
      <li><strong>Bibliografía y recursos:</strong> políticas, lineamientos y documentos de consulta.</li>
      <li><strong>Videos educativos:</strong> videos del Ministerio por tema, algunos en Lengua de Señas Colombiana.</li></ul>,
    before: openMenu("Normatividad"),
    target: openList,
  },
  {
    title: "Pestaña «Formación»",
    body: <p>Cursos de autoestudio gratis: {join(itemsOf("Formación"))}.</p>,
    before: openMenu("Formación"),
    target: openList,
  },
  {
    title: "Pestaña «Planes»",
    body: <p>Qué es gratis y qué incluye el acceso completo: docentes (ingreso o ascenso) $59.900 y directivos (rector o coordinador) $79.900, pago único.</p>,
    target: () => Array.from(document.querySelectorAll(".desktop-nav a")).find(a => a.textContent?.trim() === "Planes" && a.getClientRects().length > 0) ?? firstVisible(".institutional-bar .header-inner"),
  },
  {
    title: "Pestaña «Más»",
    body: <p>{join(institutionalLinks.map(i => i.label))}. «¿Cómo funciona?» abre el video y los 6 pasos para empezar.</p>,
    before: openMenu("Más"),
    target: openList,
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
    target: card("ingreso-docente"),
  },
  {
    title: "Ascenso y reubicación",
    body: <><p>Para docentes del Decreto 1278 que quieren ascender o reubicarse. Sus temas:</p><ul>
      <li><strong>Prueba pedagógica escrita:</strong> práctica pedagógica, evaluación formativa, reflexión docente, inclusión y diversidad, y carrera y proceso.</li>
      <li><strong>Casos de aula por área:</strong> matemáticas, lengua castellana, ciencias naturales, inglés y ciencias sociales.</li></ul></>,
    target: card("ascenso-reubicacion"),
  },
  {
    title: "Concurso para coordinador",
    body: <><p>Liderazgo pedagógico, convivencia y gestión académica. Sus temas:</p><ul>
      <li><strong>Componentes comunes:</strong> lectura crítica, razonamiento cuantitativo y competencias blandas.</li>
      <li><strong>Funciones del cargo:</strong> gestión académica, acompañamiento e inclusión, gestión directiva y administrativa, y convivencia y mediación.</li></ul></>,
    target: card("coordinador"),
  },
  {
    title: "Concurso para rector",
    body: <><p>Dirección, gestión institucional y liderazgo educativo. Sus temas:</p><ul>
      <li><strong>Componentes comunes:</strong> lectura crítica, razonamiento cuantitativo y competencias blandas.</li>
      <li><strong>Funciones del cargo:</strong> gestión directiva, gestión administrativa y financiera, y gestión académica y convivencia.</li></ul></>,
    target: card("rector"),
  },
  {
    title: "Concurso para director rural",
    body: <p>Prueba gratis propia y 400 preguntas sobre sedes, aula multigrado, comunidad y gestión escolar. La compra es la misma de rector: con un solo pago recibes las dos.</p>,
    target: card("director-rural"),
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
