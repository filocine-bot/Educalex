import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { AREA_ICON } from "@/components/area-folders";
import { BookOpen } from "lucide-react";
import { areaOutlineOf, carpetasOf } from "@/lib/public-bank-data";
import type { SimulationProfile } from "@/lib/simulation-types";

/**
 * Elección del área al entrar a Ingreso docente o Ascenso (pedido por Enadis, 29 dic 2026): cada persona ve
 * solo las carpetas de su área, sin buscarla entre las 15. Usa la misma clave que ya leían las carpetas y el
 * simulacro con tiempo, así que la elección vale en todo el sitio y se recuerda en el navegador.
 */
export const AREA_KEY = "educalex-area-elegida";
export const ALL_AREAS = "todas";
const EVENT = "educalex-area";
export const hasAreaChoice = (p: SimulationProfile) => p === "ingreso-docente" || p === "ascenso-reubicacion";

export function saveArea(id: string) {
  try { if (id) localStorage.setItem(AREA_KEY, id); else localStorage.removeItem(AREA_KEY); } catch { /* sin almacenamiento */ }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
}

export function useMyArea(profile: SimulationProfile) {
  const areas = useMemo(() => hasAreaChoice(profile) ? areaOutlineOf(profile).filter(a => carpetasOf(a)) : [], [profile]);
  const [value, setValue] = useState("");
  useEffect(() => {
    const ok = (v: string | null) => v === ALL_AREAS || areas.some(a => a.id === v);
    // Un enlace como /simulacros/ingreso-docente#matematicas ya dice cuál es el área.
    const hash = decodeURIComponent(window.location.hash.slice(1));
    let v: string | null = null;
    if (areas.some(a => a.id === hash)) { v = hash; try { localStorage.setItem(AREA_KEY, hash); } catch { /* sin almacenamiento */ } }
    else try { v = localStorage.getItem(AREA_KEY); } catch { /* sin almacenamiento */ }
    setValue(v && ok(v) ? v : "");
    const on = (e: Event) => { const d = (e as CustomEvent<string>).detail; setValue(ok(d) ? d : ""); };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [areas]);
  const [picked, setPicked] = useState(false); // recién elegida: la prueba gratis abre de una vez
  const choose = useCallback((id: string) => { setValue(id); setPicked(id !== ""); saveArea(id); }, []);
  return { picked, areas, area: areas.find(a => a.id === value), pending: areas.length > 0 && !value, choose };
}

export function AreaPicker({ profile, areas, onChoose }: { profile: SimulationProfile; areas: { id: string; title: string }[]; onChoose: (id: string) => void }) {
  const pick = (id: string) => { onChoose(id); requestAnimationFrame(() => document.getElementById("mi-area")?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  return <section className="area-pick" aria-labelledby="area-pick-title">
    <h2 id="area-pick-title">Selecciona tu área</h2>
    <p>{profile === "ascenso-reubicacion" ? "Toca el área en la que enseñas" : "Toca el área a la que aspiras"} y verás sus competencias, cada una con su prueba.</p>
    <div className="area-pick-grid">{areas.map((a, i) => { const Icon = AREA_ICON[a.id] ?? BookOpen; return <button key={a.id} type="button" className={`ap-${i % 5}`} onClick={() => pick(a.id)}><span className="ap-ic"><Icon aria-hidden="true" /></span><span>{a.title}</span></button>; })}</div>
    <button type="button" className="area-pick-all" onClick={() => pick(ALL_AREAS)}>Mi área no aparece o aún no la sé</button>
  </section>;
}

export function AreaBar({ area, onChange }: { area: { title: string } | undefined; onChange: () => void }) {
  return <p id="mi-area" className="area-bar"><MapPin aria-hidden="true" /><span>{area ? <>Tu área: <strong>{area.title}</strong></> : <strong>Estás viendo todas las áreas</strong>}</span><button type="button" onClick={onChange}>{area ? "Cambiar" : "Elegir mi área"}</button></p>;
}

/** Lista «Selecciona tu área» de las tarjetas de la portada: al elegir, lleva a las carpetas de esa área, con su prueba gratis a la vista. */
export function AreaSelect({ profile, to }: { profile: SimulationProfile; to: "/concursos/ingreso-docente" | "/concursos/ascenso-reubicacion" }) {
  const navigate = useNavigate();
  const { areas, area } = useMyArea(profile);
  const go = (id: string) => { if (!id) return; saveArea(id); void navigate({ to, hash: "perfil-tabs" }); };
  return <label className="vt-area"><span><MapPin aria-hidden="true" /> Selecciona tu área</span>
    <select value="" onChange={e => go(e.target.value)}>
      <option value="">{area ? `Tu área: ${area.title}` : "Elige aquí"}</option>
      {areas.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
    </select></label>;
}
