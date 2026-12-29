import type { PagePath } from './educalex-sitemap';

export type HeaderLink = { label: string; to: PagePath | '/' | '/docente-ia' | '/nosotros' };
export type HeaderItem = HeaderLink & { children?: HeaderLink[]; compact?: boolean };
const profiles = [
  { code: 'ingreso-docente', label: 'Ingreso docente' },
  { code: 'ascenso-reubicacion', label: 'Ascenso y reubicación' },
  { code: 'coordinador', label: 'Concurso para coordinador' },
  { code: 'rector', label: 'Concurso para rector' },
] as const;
const profileLinks = (section: 'concursos' | 'simulacros'): HeaderLink[] =>
  profiles.map(p => ({ label: p.label, to: `/${section}/${p.code}` as PagePath }));

export const headerNavigation: HeaderItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Programas', to: '/concursos', children: [...profileLinks('concursos'), { label: 'Concurso para director rural', to: '/concursos/director-rural' }] },
  { label: 'Simulacro gratis', to: '/simulacros', children: [...profileLinks('simulacros'), { label: 'Concurso para director rural', to: '/simulacros/director-rural' }] },
  { label: 'Planes y precios', to: '/planes' },
  { label: 'Diario EDUCALEX', to: '/diario' },
  { label: 'Biblioteca normativa', to: '/biblioteca', compact: true, children: [
    { label: 'Legislación educativa', to: '/biblioteca/legislacion' },
    { label: 'Guías del MEN', to: '/biblioteca/guias-men' },
    { label: 'Bibliografía y recursos', to: '/biblioteca/recursos' },
    { label: 'Videos educativos', to: '/biblioteca/videos' },
  ] },
  { label: 'Formación', to: '/formacion', compact: true, children: [
    { label: 'Guía 34 y PMI', to: '/formacion/guia-34-pmi' },
    { label: 'Inclusión, DUA y PIAR', to: '/formacion/inclusion-dua-piar' },
    { label: 'Convivencia escolar', to: '/formacion/convivencia-escolar' },
    { label: 'Ruta de Atención Integral', to: '/formacion/ruta-atencion-integral' },
    { label: 'Educación rural', to: '/formacion/educacion-rural' },
    { label: 'STEAM y robótica', to: '/formacion/steam-robotica' },
    { label: 'Dilemas educativos', to: '/formacion/dilemas-educativos' },
    { label: 'Herramientas de IA', to: '/formacion/herramientas-ia' },
  ] },
  { label: 'EducatIA', to: '/docente-ia', compact: true },
  { label: 'Mi cuenta', to: '/mi-cuenta', compact: true },
];
export const institutionalLinks: HeaderLink[] = [
  { label: '¿Cómo funciona?', to: '/guia-de-uso' },
  { label: 'Nuestra Academia (Nosotros)', to: '/nosotros' },
  { label: 'Asesoría en investigación', to: '/asesoria-investigacion' },
  { label: 'Preguntas frecuentes', to: '/preguntas-frecuentes' },
  { label: 'Contacto', to: '/contacto' },
];