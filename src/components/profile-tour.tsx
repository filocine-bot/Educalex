import { useMemo } from "react";
import { PageTour, openFold, type TourStep } from "@/components/page-tour";
import { GROUP_LABEL, areaGroupLabel } from "@/lib/exam-labels";
import { areaOutlineOf, outlineOf } from "@/lib/public-bank-data";
import { pages, type AcademicModule } from "@/lib/educalex-sitemap";
import type { SimulationProfile } from "@/lib/simulation-bank";

const NAME: Record<SimulationProfile, string> = {
  "ingreso-docente": "Ingreso a la carrera docente",
  "ascenso-reubicacion": "Ascenso y reubicación",
  coordinador: "Concurso para coordinador",
  rector: "Concurso para rector y director rural",
};

/** Pulsa una pestaña del perfil por su texto, para mostrar su contenido durante el recorrido. */
const tab = (text: string) => () => {
  const b = Array.from(document.querySelectorAll<HTMLButtonElement>("#perfil-tabs button")).find(x => x.textContent?.includes(text));
  b?.click();
};
const panel = () => document.querySelector("#perfil-tabs + [role=tabpanel]");

/** Recorrido de la página de un perfil: pestañas, temas de la prueba y secciones de estudio. */
export function ProfileTour({ profile }: { profile: SimulationProfile }) {
  const steps = useMemo<TourStep[]>(() => {
    const comps = outlineOf(profile);
    const labels = GROUP_LABEL[profile];
    const areas = areaOutlineOf(profile);
    const page = pages[`/concursos/${profile}`] as { academicModules?: AcademicModule[] } | undefined;
    const modules = page?.academicModules ?? [];
    const list = (items: { title: string; count: number }[]) => items.map(c => `${c.title} (${c.count})`).join(", ");
    const comunes = comps.filter(c => c.group === "comunes");
    const propio = comps.filter(c => c.group === "pedagogicas");
    const areaTab = profile === "rector" ? "Director rural" : "Pruebas por área";
    const s: TourStep[] = [
      {
        title: `Bienvenida al perfil: ${NAME[profile]}`,
        body: <p>Arriba están las pestañas del perfil: <strong>Prueba gratis</strong>, <strong>Estructura de la prueba</strong>{areas.length > 0 && <> y <strong>{areaTab}</strong></>}. Tócalas para cambiar lo que ves. Te muestro cada una.</p>,
        target: () => document.querySelector("#perfil-tabs"),
      },
      {
        title: "Prueba gratis",
        body: <p>10 preguntas de este perfil, con la explicación de cada respuesta y la norma que la sustenta. Al terminar ves tu resultado y los temas que debes reforzar. No necesitas cuenta.</p>,
        before: tab("Prueba gratis"),
        target: panel,
      },
      {
        title: "Estructura de la prueba",
        body: <p>Las etapas del concurso, los componentes que se evalúan y el puntaje mínimo del cargo, con las fuentes oficiales.</p>,
        before: tab("Estructura"),
        target: panel,
      },
    ];
    if (areas.length > 0) s.push({
      title: areaTab,
      body: profile === "rector" ? <p>La carpeta del cargo de director rural: 10 preguntas gratis y 400 más con la preparación completa.</p> : <p>Una pestaña por área: {areas.map(a => a.title).join(", ")}. El primer bloque de cada área es gratis.</p>,
      before: tab(areaTab),
      target: panel,
    });
    s.push({
      title: "Los temas que se evalúan",
      body: <><p>El simulacro completo, organizado en bloques cortos de práctica (entre paréntesis, cuántas preguntas hay):</p><ul>
        {comunes.length > 0 && <li><strong>{labels.comunes}:</strong> {list(comunes)}.</li>}
        {propio.length > 0 && <li><strong>{labels.propio}:</strong> {list(propio)}.</li>}
        {areas.length > 0 && <li><strong>{areaGroupLabel(profile)}:</strong> {list(areas)}.</li>}
        <li><strong>Simulacro con tiempo:</strong> 40 preguntas cronometradas, estilo examen.</li></ul>
        <p>Se habilitan con el pago único del perfil.</p></>,
      before: tab("Prueba gratis"),
      target: () => document.querySelector(".comp-locks"),
    });
    s.push({
      title: "Ejemplos de práctica",
      body: <p>Casos gratis para practicar: la <strong>Ruta de Atención Integral</strong> (situaciones tipo I, II y III) y los <strong>Dilemas educativos</strong>.</p>,
      target: () => openFold("Ejemplos de práctica"),
    });
    if (modules.length > 0) s.push({
      title: "Módulos de preparación",
      body: <><p>Los módulos de estudio de este perfil:</p><ul>{modules.map(m => <li key={m.title}>{m.title}</li>)}</ul></>,
      target: () => openFold("Módulos de preparación"),
    });
    s.push({
      title: "Referentes y fuentes oficiales",
      body: <p>Los documentos oficiales de la CNSC y del Ministerio de Educación en que se basa la preparación, con su enlace.</p>,
      target: () => openFold("Referentes y fuentes oficiales"),
    });
    return s;
  }, [profile]);
  return <div className="page-tour-row"><PageTour steps={steps} buttonLabel="Recorrido por este perfil" label={`Recorrido por el perfil ${NAME[profile]}`} /></div>;
}
