import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Bot, ChartNoAxesCombined, ClipboardCheck, CreditCard, KeyRound, LayoutGrid, ListChecks, Mail, Menu, Search, Settings, Trophy, UserRound, Users, type LucideIcon } from "lucide-react";

type Step = { icon: LucideIcon; tone: string; title: string; body: ReactNode; demo: ReactNode; action?: { to: string; label: string } };

export const startSteps: Step[] = [
  {
    icon: ClipboardCheck, tone: "blue", title: "Elige tu perfil y toca «Prueba gratis»",
    body: <>En la portada elige tu perfil y toca <strong>«Prueba gratis»</strong>. El test empieza de inmediato: <strong>10 preguntas</strong> con su explicación y la norma que la sustenta. No necesitas cuenta.</>,
    demo: <div className="tour-mock"><strong>Ingreso a la carrera docente</strong><span className="tour-btn">▶ Prueba gratis</span></div>,
    action: { to: "/", label: "Ir a la portada" },
  },
  {
    icon: Trophy, tone: "green", title: "Mira tu resultado y qué reforzar",
    body: <>Al terminar ves <strong>tu resultado</strong> y los <strong>temas que debes reforzar</strong>. Puedes repasar tus errores o repetir la prueba.</>,
    demo: <div className="tour-mock"><strong>Tu resultado: 7 de 10</strong><small>Temas que debes reforzar</small><span className="tour-level">Inclusión (1)</span><span className="tour-level">Evaluación (1)</span></div>,
  },
  {
    icon: ListChecks, tone: "gold", title: "Conoce la estructura de la prueba",
    body: <>En tu perfil toca <strong>«Estructura de la prueba»</strong>: verás las etapas, los componentes que se evalúan y el puntaje mínimo de tu cargo.</>,
    demo: <div className="tour-mock"><span className="tour-level ok">1 · Prueba de aptitudes y competencias</span><span className="tour-level">2 · Psicotécnica</span><span className="tour-level">3 · Antecedentes y entrevista</span></div>,
  },
  {
    icon: CreditCard, tone: "red", title: "Pasa al siguiente nivel con un solo pago",
    body: <>Debajo de la prueba ves las competencias con candado. Toca <strong>«Pagar»</strong>: en <strong>Wompi</strong> escribe <strong>tu correo</strong> y te llega un enlace que activa tu simulacro. Sin contraseñas. Docentes $59.900 · Directivos $79.900. Pago único.</>,
    demo: <div className="tour-mock"><strong>Preparación completa · Coordinador</strong><span className="tour-price">$79.900</span><span className="tour-btn">Pagar</span></div>,
    action: { to: "/planes", label: "Ver qué incluye" },
  },
  {
    icon: KeyRound, tone: "purple", title: "Practica por componentes",
    body: <>Con el pago se abren el <strong>simulacro por componentes</strong> de la prueba, en <strong>bloques de 10 preguntas</strong> (3 intentos por bloque), y el <strong>simulacro con tiempo</strong> de 40 preguntas, con retroalimentación y refuerzo de tus temas. Para volver otro día: <strong>Ingresar</strong> → tu correo → toca el enlace.</>,
    demo: <div className="tour-mock"><span className="tour-level ok">Lectura crítica · Bloque 1 <b>Empezar</b></span><small>Intentos 0 de 3</small><span className="tour-level ok">Simulacro con tiempo · 40</span></div>,
  },
  {
    icon: Bot, tone: "teal", title: "Estudia gratis y pregunta a EducatIA",
    body: <>En <strong>Normatividad</strong> cada norma está resumida, con su aplicación en contextos educativos y la ficha para descargar en PDF. Practica con <strong>estudios de caso</strong> (Ruta de Atención Integral y dilemas) y pregúntale a <strong>EducatIA</strong>, que responde con voz.</>,
    demo: <div className="tour-mock tour-chat"><span className="tour-q">¿Qué dice el Decreto 1278 sobre la evaluación?</span><span className="tour-a">El Decreto 1278 de 2002 establece… (Fuente: art. 26)</span></div>,
    action: { to: "/biblioteca", label: "Ir a Normatividad" },
  },
];

/** Recorrido por la portada: qué hay en cada parte de la página principal. */
export const homeSteps: Step[] = [
  {
    icon: Menu, tone: "blue", title: "La barra de arriba",
    body: <>Arriba están las secciones de la página: <strong>Mi preparación</strong> (tu perfil), <strong>Simulacros</strong>, <strong>Normatividad</strong>, <strong>Formación</strong>, <strong>Planes</strong> y <strong>Más</strong>. A la derecha: <strong>Escríbenos</strong> (WhatsApp), el robot de <strong>EducatIA</strong>, <strong>Ingresar</strong> e <strong>Inicio</strong>. En el celular todo está en el botón <strong>Menú</strong>.</>,
    demo: <div className="tour-mock"><span className="tour-level ok">Mi preparación ▾</span><span className="tour-level ok">Simulacros ▾</span><span className="tour-level ok">Normatividad ▾</span><span className="tour-level ok">Formación ▾</span><span className="tour-level ok">Planes · Más ▾</span></div>,
  },
  {
    icon: Search, tone: "teal", title: "Buscar y la segunda barra",
    body: <>Con <strong>Buscar</strong> encuentras una norma, un curso o un tema escribiendo una palabra, por ejemplo «1290» o «convivencia». En la segunda barra están <strong>¿Cómo funciona?</strong>, <strong>Nuestra Academia</strong>, <strong>Asesoría en investigación</strong>, <strong>Preguntas frecuentes</strong> y <strong>Contacto</strong>.</>,
    demo: <div className="tour-mock"><span className="tour-btn">Buscar: «Decreto 1290»</span><small>Ficha del Decreto 1290 de 2009</small><small>Curso: Evaluación formativa</small></div>,
  },
  {
    icon: Users, tone: "gold", title: "¿Cuál es tu objetivo profesional?",
    body: <>Cuatro tarjetas, una por perfil: <strong>Ingreso a la carrera docente</strong>, <strong>Ascenso y reubicación</strong>, <strong>Concurso para coordinador</strong> y <strong>Concurso para rector</strong>. Cada una tiene su botón <strong>«Prueba gratis»</strong>, que te lleva a tu perfil y empieza la prueba.</>,
    demo: <div className="tour-mock"><strong>Ingreso a la carrera docente</strong><span className="tour-btn">▶ Prueba gratis</span><strong>Ascenso y reubicación</strong><span className="tour-btn">▶ Prueba gratis</span></div>,
  },
  {
    icon: ListChecks, tone: "green", title: "Prepárate con conocimiento, estrategia y práctica",
    body: <>Aquí ves los seis ejes que trabaja EDUCALEX: legislación educativa, competencias pedagógicas, gestión académica y administrativa, liderazgo, análisis de casos y simulacros.</>,
    demo: <div className="tour-mock"><span className="tour-level">Legislación y normatividad</span><span className="tour-level">Competencias pedagógicas</span><span className="tour-level">Análisis de casos</span><span className="tour-level">Simulacros</span></div>,
  },
  {
    icon: Bot, tone: "purple", title: "EducatIA, tu asistente con voz",
    body: <>Pregúntale a <strong>EducatIA</strong> escribiendo o con tu voz, y escucha la respuesta en voz alta. Responde con la biblioteca de fuentes verificadas: Ley 115, Decreto 1278, Ley 1620, PIAR, Guía 34, SIEE y más.</>,
    demo: <div className="tour-mock tour-chat"><span className="tour-q">¿Quién aprueba el SIEE?</span><span className="tour-a">El consejo directivo… (Fuente: Decreto 1290 de 2009)</span></div>,
    action: { to: "/docente-ia", label: "Abrir EducatIA" },
  },
  {
    icon: LayoutGrid, tone: "red", title: "Todo para tu desarrollo profesional",
    body: <>Siete accesos directos: <strong>Escuela de Formación Docente</strong> (cursos), <strong>Guía 34 y Plan de Mejoramiento</strong>, <strong>Legislación educativa</strong>, <strong>Guías del MEN</strong>, <strong>Bibliografía y recursos</strong>, <strong>Videos educativos</strong> y <strong>Simulacros</strong>. Estas secciones de estudio son gratis.</>,
    demo: <div className="tour-mock"><span className="tour-level ok">Escuela de Formación Docente →</span><span className="tour-level ok">Legislación educativa →</span><span className="tour-level ok">Videos educativos →</span><span className="tour-level ok">Simulacros →</span></div>,
    action: { to: "/biblioteca", label: "Ir a Normatividad" },
  },
  {
    icon: Mail, tone: "teal", title: "La fundadora y el contacto",
    body: <>Al final conoces a la fundadora de EDUCALEX y encuentras el <strong>contacto</strong>: WhatsApp, correo, Instagram, Facebook, el formulario y un <strong>código QR</strong> para compartir la página.</>,
    demo: <div className="tour-mock"><span className="tour-btn">WhatsApp +57 301 874 7379</span><small>educalexcolombia@gmail.com</small><small>Instagram · Facebook · QR</small></div>,
  },
];

/** Recorrido por los perfiles: qué trae la página de cada perfil. */
export const profileSteps: Step[] = [
  {
    icon: LayoutGrid, tone: "blue", title: "Lo que tiene cada perfil",
    body: <>Al entrar a un perfil ves sus pestañas: <strong>Prueba gratis</strong> (10 preguntas con explicación), <strong>Estructura de la prueba</strong> (etapas, componentes y puntaje mínimo) y, en ingreso y ascenso, <strong>Pruebas por área</strong>. Más abajo: <strong>Ejemplos de práctica</strong>, <strong>Módulos de preparación</strong> y <strong>Referentes y fuentes oficiales</strong>.</>,
    demo: <div className="tour-mock"><span className="tour-btn">▶ Prueba gratis</span><span className="tour-level ok">Estructura de la prueba</span><span className="tour-level ok">Pruebas por área</span><small>Ejemplos · Módulos · Fuentes</small></div>,
  },
  {
    icon: Trophy, tone: "blue", title: "Ingreso a la carrera docente",
    body: <>Para licenciados y profesionales que aspiran a ser docentes. El simulacro sigue los componentes de la prueba de la CNSC: <strong>componentes comunes</strong> (lectura crítica, razonamiento cuantitativo y competencias blandas) y <strong>conocimientos disciplinares y competencias pedagógicas</strong>. Además, <strong>pruebas por área</strong>: matemáticas, lengua castellana, ciencias naturales, inglés y ciencias sociales (el bloque 1 es gratis).</>,
    demo: <div className="tour-mock"><strong>Ingreso docente</strong><span className="tour-level ok">Componentes comunes</span><span className="tour-level ok">Disciplinares y pedagógicas</span><span className="tour-level lock">Pruebas por área · 5 áreas</span></div>,
    action: { to: "/concursos/ingreso-docente", label: "Ir a Ingreso docente" },
  },
  {
    icon: ChartNoAxesCombined, tone: "green", title: "Ascenso y reubicación",
    body: <>Para docentes del Decreto 1278 que buscan ascender o reubicarse. Practicas la <strong>prueba pedagógica</strong>: práctica pedagógica, evaluación formativa, reflexión docente, inclusión y diversidad, y carrera y proceso. También hay <strong>casos de aula por área</strong> (el bloque 1 es gratis).</>,
    demo: <div className="tour-mock"><strong>Ascenso y reubicación</strong><span className="tour-level ok">Práctica pedagógica</span><span className="tour-level ok">Evaluación formativa</span><span className="tour-level lock">Casos por área · 5 áreas</span></div>,
    action: { to: "/concursos/ascenso-reubicacion", label: "Ir a Ascenso y reubicación" },
  },
  {
    icon: Settings, tone: "red", title: "Concurso para coordinador",
    body: <>Liderazgo pedagógico, convivencia y gestión académica. El simulacro tiene los <strong>componentes comunes</strong> y los <strong>conocimientos disciplinares y competencias pedagógicas</strong> con las funciones del cargo de coordinador. Cursos recomendados: Guía 34, PMI, convivencia escolar e inclusión.</>,
    demo: <div className="tour-mock"><strong>Coordinador</strong><span className="tour-level ok">Componentes comunes</span><span className="tour-level ok">Gestión académica</span><span className="tour-level ok">Convivencia y mediación</span></div>,
    action: { to: "/concursos/coordinador", label: "Ir a Coordinador" },
  },
  {
    icon: UserRound, tone: "gold", title: "Concurso para rector",
    body: <>Dirección, gestión institucional y liderazgo educativo. El simulacro tiene los <strong>componentes comunes</strong> y los <strong>conocimientos disciplinares y competencias pedagógicas</strong> con las funciones del cargo de rector: gestión directiva, administrativa y financiera, y académica y de convivencia.</>,
    demo: <div className="tour-mock"><strong>Rector</strong><span className="tour-level ok">Gestión directiva</span><span className="tour-level ok">Administrativa y financiera</span><span className="tour-level ok">Académica y convivencia</span></div>,
    action: { to: "/concursos/rector", label: "Ir a Rector" },
  },
  {
    icon: BookOpen, tone: "teal", title: "Lo gratis y lo del acceso completo",
    body: <>En todos los perfiles son gratis la <strong>prueba de 10 preguntas</strong>, la estructura de la prueba, la biblioteca, los videos y los cursos. Con el acceso completo (pago único) se abren todos los bloques del simulacro por componentes y el simulacro con tiempo.</>,
    demo: <div className="tour-mock"><span className="tour-level ok">Prueba gratis · 10 preguntas</span><span className="tour-level ok">Biblioteca y cursos</span><span className="tour-level lock">Simulacro completo · con pago</span></div>,
    action: { to: "/planes", label: "Ver planes" },
  },
];

type TourProps = { steps?: Step[]; label?: string; endLabel?: string };

/** Recorrido guiado paso a paso (uno a la vez), con opción de ver todos. */
export function GuidedTour({ steps = startSteps, label = "Cómo usar EDUCALEX", endLabel = "¡Empezar ahora!" }: TourProps) {
  const [i, setI] = useState(0);
  const [all, setAll] = useState(false);
  const s = steps[i]!;
  if (all) return <div className="tour">
    <ol className="tour-all">{steps.map((st, n) => <li key={st.title}><span className={`tour-ico tone-${st.tone}`}><st.icon aria-hidden="true" /></span><div><h2>{n + 1}. {st.title}</h2><p>{st.body}</p></div></li>)}</ol>
    <button type="button" className="tour-link" onClick={() => setAll(false)}>Ver como recorrido guiado</button>
  </div>;
  return <section className="tour" aria-roledescription="recorrido" aria-label={label}>
    <div className="tour-head">
      <span className="tour-count">Paso {i + 1} de {steps.length}</span>
      <div className="tour-dots" role="tablist" aria-label="Pasos">{steps.map((st, n) => <button key={st.title} type="button" role="tab" aria-selected={n === i} aria-label={`Paso ${n + 1}: ${st.title}`} className={n === i ? "on" : n < i ? "done" : ""} onClick={() => setI(n)} />)}</div>
    </div>
    <div className="tour-card" key={i}>
      <div className="tour-text">
        <span className={`tour-ico tone-${s.tone}`}><s.icon aria-hidden="true" /></span>
        <h2 aria-live="polite">{s.title}</h2>
        <p>{s.body}</p>
        {s.action && <Link to={s.action.to} className="tour-action">{s.action.label} <ArrowRight aria-hidden="true" /></Link>}
      </div>
      <div className="tour-demo" aria-hidden="true">{s.demo}</div>
    </div>
    <div className="tour-nav">
      <button type="button" className="tour-prev" onClick={() => setI(i - 1)} disabled={i === 0}><ArrowLeft aria-hidden="true" /> Anterior</button>
      {i < steps.length - 1
        ? <button type="button" className="tour-next" onClick={() => setI(i + 1)}>Siguiente <ArrowRight aria-hidden="true" /></button>
        : <Link to="/" className="tour-next">{endLabel} <ArrowRight aria-hidden="true" /></Link>}
    </div>
    <button type="button" className="tour-link" onClick={() => setAll(true)}>Ver todos los pasos en una lista</button>
  </section>;
}
