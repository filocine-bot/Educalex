// Nombre único de cada perfil en todo el sitio (decisión de dic. 2026).
import type { SimulationProfile } from "@/lib/simulation-types";
export const CONCURSO_NAME: Record<SimulationProfile, string> = {
  "ingreso-docente": "Ingreso a la carrera docente",
  "ascenso-reubicacion": "Ascenso y reubicación salarial",
  rector: "Concurso para rector y director rural",
  coordinador: "Concurso para coordinador",
};
