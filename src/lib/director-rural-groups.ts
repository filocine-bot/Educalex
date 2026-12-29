import { BookOpen, HeartHandshake, School, Users } from "lucide-react";

/** Grupos de las 17 carpetas de Director rural. */
export const drGroupOf = (c: { title: string }) => /^Psicotécnica/.test(c.title) ? 3 : /^Gestión/.test(c.title) ? 2 : /^(Lectura|Razonamiento)/.test(c.title) ? 0 : 1;
export const DR_GROUPS = [
  { label: "Componentes generales", icon: BookOpen },
  { label: "Competencias blandas", icon: Users },
  { label: "Conocimientos del cargo", icon: School },
  { label: "Prueba psicotécnica", icon: HeartHandshake },
];
export const DR_NOTE = "Incluye las 400 preguntas de director rural y también la preparación de rector. Al aprobarse tu pago, se activan de inmediato y te llega el acceso al correo.";
