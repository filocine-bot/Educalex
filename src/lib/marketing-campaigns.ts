import type { SimulationProfile } from "@/lib/simulation-bank";

/**
 * Cuatro campañas listas para montar en Meta Ads (Facebook e Instagram) y Google Ads.
 * Nada se activa desde EDUCALEX: la administradora copia los textos y sube las imágenes en cada plataforma.
 * El presupuesto es una sugerencia de arranque que se edita en el panel.
 */
export const SITE = "https://www.educalex.co";
export const FORMATS = [
  { size: "1080x1080", use: "Publicación cuadrada (feed)" },
  { size: "1080x1350", use: "Publicación vertical (feed)" },
  { size: "1080x1920", use: "Historias y Reels" },
  { size: "1200x628", use: "Anuncio horizontal (Facebook, Google Display)" },
] as const;

export type CampaignKit = {
  program: SimulationProfile; name: string; price: string; landing: string;
  headline: string; primary: string; description: string; cta: string;
  audience: string; googleKeywords: string[]; script: { t: string; scene: string; voice: string }[];
  budget: { daily: number; days: number };
};

export const CAMPAIGN_KITS: CampaignKit[] = [
  { program: "ingreso-docente", name: "Ingreso docente", price: "$59.900", landing: "/concursos/ingreso-docente",
    headline: "¡Prepárate para alcanzar tu nombramiento docente!",
    primary: "¿Te presentas al concurso docente 2026? Practica con simulacros por componentes, pruebas por área y retroalimentación con la norma en cada respuesta. Haz gratis la prueba de 10 preguntas y descubre qué reforzar. Preparación completa: $59.900, un solo pago.",
    description: "Simulacros con retroalimentación normativa · Pago único", cta: "Más información",
    audience: "Colombia · 22 a 45 años · licenciados y profesionales interesados en docencia, educación, concurso docente, CNSC.",
    googleKeywords: ["concurso docente 2026", "simulacro concurso docente", "preparación concurso docente", "prueba CNSC docentes"],
    script: [
      { t: "0–3 s", scene: "Docente frente al computador, gesto de duda.", voice: "¿Vas al concurso docente?" },
      { t: "3–12 s", scene: "Pantalla de EDUCALEX: pregunta, explicación y norma.", voice: "Practica con casos del aula y la norma que respalda cada respuesta." },
      { t: "12–20 s", scene: "Resultado de la prueba gratis y temas por reforzar.", voice: "Haz gratis la prueba de 10 preguntas y descubre qué reforzar." },
      { t: "20–27 s", scene: "Logo, precio $59.900 y www.educalex.co.", voice: "Preparación completa por $59.900, un solo pago. Entra a educalex punto ce o." },
    ], budget: { daily: 20000, days: 14 } },
  { program: "ascenso-reubicacion", name: "Ascenso y reubicación", price: "$59.900", landing: "/concursos/ascenso-reubicacion",
    headline: "¡Tu experiencia merece nuevas oportunidades de crecimiento profesional!",
    primary: "Prepárate para avanzar en el escalafón con casos de práctica pedagógica, evaluación formativa, inclusión y pruebas por área. Retroalimentación con la norma en cada respuesta. Un solo pago de $59.900, sin suscripción.",
    description: "Práctica pedagógica y evaluación formativa · Pago único", cta: "Más información",
    audience: "Colombia · 28 a 60 años · docentes en ejercicio del Decreto 1278 interesados en ascenso, escalafón, evaluación docente.",
    googleKeywords: ["ascenso docente 1278", "reubicación salarial docente", "evaluación ascenso docentes", "escalafón decreto 1278"],
    script: [
      { t: "0–3 s", scene: "Docente con años de experiencia en el aula.", voice: "Tu experiencia merece crecer." },
      { t: "3–12 s", scene: "Pantalla: componentes del ascenso y pregunta con explicación.", voice: "Practica los casos pedagógicos y la evaluación formativa del ascenso." },
      { t: "12–20 s", scene: "Pruebas por área disciplinar.", voice: "Con pruebas por área y la norma que respalda cada respuesta." },
      { t: "20–27 s", scene: "Logo, precio y web.", voice: "Un solo pago de $59.900. Prueba gratis en educalex punto ce o." },
    ], budget: { daily: 20000, days: 14 } },
  { program: "rector", name: "Rector", price: "$79.900", landing: "/concursos/rector",
    headline: "¡Prepárate para liderar instituciones educativas que transforman vidas!",
    primary: "Concurso para rector: practica gestión directiva, administrativa y financiera, académica y de convivencia con casos situacionales y retroalimentación normativa. Prueba gratis de 10 preguntas. Preparación completa: $79.900, un solo pago.",
    description: "Gestión directiva, administrativa y académica · Pago único", cta: "Más información",
    audience: "Colombia · 30 a 60 años · docentes y directivos interesados en gestión educativa, liderazgo, rectoría.",
    googleKeywords: ["concurso rector 2026", "simulacro rector CNSC", "preparación concurso directivo docente", "gestión directiva Guía 34"],
    script: [
      { t: "0–3 s", scene: "Directivo en la entrada de un colegio.", voice: "¿Quieres ser rector?" },
      { t: "3–12 s", scene: "Pantalla: caso de gestión directiva con explicación.", voice: "Practica las cuatro gestiones con casos situacionales de una institución." },
      { t: "12–20 s", scene: "Simulacro con tiempo.", voice: "Simulacro con tiempo y la norma en cada respuesta." },
      { t: "20–27 s", scene: "Logo, precio y web.", voice: "Preparación completa por $79.900. Entra a educalex punto ce o." },
    ], budget: { daily: 20000, days: 14 } },
  { program: "coordinador", name: "Coordinador", price: "$79.900", landing: "/concursos/coordinador",
    headline: "¡Convierte tu experiencia pedagógica en liderazgo institucional!",
    primary: "Concurso para coordinador: fortalece la gestión académica, la inclusión, la convivencia y la mediación escolar con casos situacionales y retroalimentación normativa. Prueba gratis de 10 preguntas. Preparación completa: $79.900, un solo pago.",
    description: "Gestión académica, convivencia y mediación · Pago único", cta: "Más información",
    audience: "Colombia · 28 a 55 años · docentes interesados en coordinación académica, convivencia escolar, Ley 1620.",
    googleKeywords: ["concurso coordinador 2026", "simulacro coordinador docente", "convivencia escolar ley 1620", "preparación coordinador CNSC"],
    script: [
      { t: "0–3 s", scene: "Coordinadora atendiendo a dos estudiantes.", voice: "¿Sabrías qué ruta seguir en este caso?" },
      { t: "3–12 s", scene: "Pantalla: caso de convivencia tipo I y explicación.", voice: "Practica gestión académica, convivencia y mediación con casos situacionales." },
      { t: "12–20 s", scene: "Resultado y temas por reforzar.", voice: "Prueba gratis y descubre qué reforzar." },
      { t: "20–27 s", scene: "Logo, precio y web.", voice: "Preparación completa por $79.900. Educalex punto ce o." },
    ], budget: { daily: 20000, days: 14 } },
];

/** Enlace con parámetros UTM para cada plataforma. */
export function utmLink(kit: CampaignKit, platform: "facebook" | "instagram" | "google") {
  const medium = platform === "google" ? "cpc" : "paid_social";
  return `${SITE}${kit.landing}?utm_source=${platform}&utm_medium=${medium}&utm_campaign=${kit.program}-dic2026`;
}
