import { useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, BookOpen, Brain, Cpu, Dumbbell, FlaskConical, Globe2, HeartPulse, Languages, Leaf, Lightbulb, Music, Palette, Search, Shapes, TrendingUp, Zap, Calculator, ChevronDown, ClipboardCheck, Clock3, GraduationCap, HandHeart, Landmark, Megaphone, PenLine, Scale, School, Sparkles, Target, Users, type LucideIcon } from "lucide-react";
import { AREA_ICON } from "@/components/area-folders";
import { FolderPanel } from "@/components/folder-tile";
import { cleanTitle, stagesOf, whatOf } from "@/lib/competency-info";
import { publicBank, type OutlineComponent } from "@/lib/public-bank-data";
import type { SimulationProfile } from "@/lib/simulation-types";

const ICONS: [RegExp, LucideIcon][] = [
  [/biológicos|desarrollo infantil/i, Leaf], [/químicos/i, FlaskConical], [/procesos físicos/i, Zap], [/espacial/i, Shapes], [/aleatorio/i, BarChart3], [/variacional/i, TrendingUp],
  [/tecnología/i, Cpu], [/simbólicos|apreciación|estética/i, Palette], [/lingüística|comunicativa$|inglés/i, Languages], [/religios|sentido/i, Sparkles], [/cultura|sociales|perspectivas/i, Globe2],
  [/motriz|deportiva/i, Dumbbell], [/condición física/i, HeartPulse], [/expresiva|sensibilidad|rectoras/i, Music], [/familia/i, HandHeart], [/investigación/i, Search], [/lógica/i, Lightbulb],
  [/lectura|literatura|textual|textos|lengua/i, BookOpen], [/cuantitativo|numérico|economía|matemáticas/i, Calculator], [/blandas|equipo|social|relaciones|comunidad|comunitaria|familia/i, Users], [/psicotécnica|pensamiento|cognitiva|conocimiento/i, Brain], [/liderazgo|directiva|política/i, Landmark], [/ética|moral|normatividad|ciudadan/i, Scale], [/inclusión|emocional|atención/i, HandHeart], [/evaluación|seguimiento/i, ClipboardCheck], [/planeación|didáctica|pedagógica/i, PenLine], [/desarrollo de la práctica|académica/i, GraduationCap], [/administrativa/i, School], [/comunicaci/i, Megaphone], [/iniciativa|logro|negociación/i, Target]];
const iconOf = (t: string) => ICONS.find(([r]) => r.test(t))?.[1] ?? Sparkles;

/**
 * Infografía de lo que se evalúa (pedida por Enadis, 29 dic 2026): cada competencia es un botón con su prueba.
 * Sin pago se despliega lo que trae, con un ejemplo gratis; con el pago, el botón abre esa prueba.
 */
export function CompetencyMap({ profile, area, cargo, owned, to, onOpen, actions, middle }: { middle?: ReactNode; profile: SimulationProfile; area?: OutlineComponent | undefined; cargo?: "director-rural" | undefined; owned: boolean; to: string; onOpen?: ((id: string, c?: OutlineComponent) => void) | undefined; actions?: ReactNode }) {
  const [open, setOpen] = useState<string | null>(null);
  const stages = useMemo(() => stagesOf(profile, { area, cargo }), [profile, area, cargo]);
  const pool = useMemo(() => [...(area ? publicBank.areaFree[profile]?.[area.id] ?? [] : []), ...publicBank.trial[cargo ?? profile]!.basic], [profile, area, cargo]);
  const Hub = area ? AREA_ICON[area.id] ?? BookOpen : cargo ? School : profile === "rector" ? Landmark : Users;
  const name = area?.title ?? (cargo ? "Director rural" : profile === "rector" ? "Rector" : profile === "coordinador" ? "Coordinador" : "Práctica general");
  const main = stages.filter(s => s.tone !== "more").flatMap(s => s.items);
  const total = main.reduce((n, c) => n + c.count, 0);
  const max = Math.max(...stages.flatMap(s => s.items.map(i => i.count)));
  const card = (c: OutlineComponent, tone: string) => {
    const Icon = c.id === "timed" ? Clock3 : iconOf(c.title), on = open === c.id;
    const inner = <><span className="cmap-ic"><Icon aria-hidden="true" /></span><strong>{cleanTitle(c.title)}{tone === "more" && /^(Lectura|Razonamiento|Competencias b|Prueba p)/.test(c.title) ? " · nivel extra" : ""}</strong><span className="cmap-what">{whatOf(c.title)}</span>
      <span className="cmap-meter" aria-hidden="true"><i style={{ width: `${Math.max(12, Math.round(c.count / max * 100))}%` }} /></span><span className="cmap-n">{c.count} preguntas</span>
      <span className="cmap-go">{owned ? <>Empezar <ArrowRight aria-hidden="true" /></> : <>{on ? "Cerrar" : "Ver esta prueba"} <ChevronDown aria-hidden="true" /></>}</span></>;
    const cls = `cmap-card t-${tone}${on ? " is-on" : ""}`;
    if (owned) return onOpen ? <button key={c.id} id={`comp-${c.id}`} type="button" className={cls} onClick={() => onOpen(c.id, c)}>{inner}</button> : <Link key={c.id} id={`comp-${c.id}`} to={to} hash={`abrir=${c.id}`} className={cls}>{inner}</Link>;
    return [<button key={c.id} id={`comp-${c.id}`} type="button" className={cls} aria-expanded={on} onClick={() => setOpen(on ? null : c.id)}>{inner}</button>, on && <FolderPanel key={`${c.id}-p`} folder={c} pool={pool} actions={actions} />];
  };
  const share = (s: { items: OutlineComponent[] }) => s.items.reduce((n, c) => n + c.count, 0);
  const core = stages.filter(s => s.tone !== "more");
  // Desde el resumen, tocar una competencia baja a su carpeta (y la abre si aún no ha pagado).
  const jump = (c: OutlineComponent) => { if (!owned) setOpen(c.id); requestAnimationFrame(() => document.getElementById(`comp-${c.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  const timed = { id: "timed", group: "comunes", title: "Simulacro con tiempo", what: "", count: 40, blocks: [{ id: "timed", label: "Simulacro", from: 1, to: 40, count: 40 }] } as OutlineComponent;
  return <div className="cmap" aria-label={`Infografía: qué se evalúa en ${name}`}>
    <header className="cmap-hub"><span className="cmap-hub-ic"><Hub aria-hidden="true" /></span><div><p>Lo que se evalúa</p><h3>{name}</h3></div>
      <ul><li><b>{main.length}</b> competencias</li><li><b>{total}</b> preguntas</li><li><b>1</b> simulacro final</li></ul></header>
    <section className="cmap-sum" aria-label="Resumen de lo que se evalúa">
      <p className="cmap-sum-t">Así se reparten las {total} preguntas de tu preparación</p>
      <div className="cmap-bar" aria-hidden="true">{core.map(s => <i key={s.id} className={`t-${s.tone}`} style={{ flexGrow: share(s) }}>{Math.round(share(s) / total * 100)} %</i>)}</div>
      <ul>{core.map((s, i) => <li key={s.id} className={`t-${s.tone}`}><p><b>{i + 1}</b><strong>{s.title}</strong><em>{share(s)} preguntas</em></p><div>{s.items.map(c => <button key={c.id} type="button" onClick={() => jump(c)}>{cleanTitle(c.title)}</button>)}</div></li>)}</ul>
      <small>Es la organización de la práctica en EDUCALEX, no la distribución oficial de la prueba.</small>
    </section>
    {middle}
    <h3 className="cmap-folders">Tus carpetas de simulacros</h3>
    <p className="cmap-ask">¿Por dónde quieres empezar? <span>Toca una carpeta y abre su prueba.</span></p>
    <ol className="cmap-road">
      {stages.map((s, i) => <li key={s.id} className={`cmap-stage t-${s.tone}`}>
        <div className="cmap-head"><b>{i + 1}</b><div><h4>{s.title}</h4><p>{s.note}</p></div></div>
        <div className="cmap-grid">{s.items.map(c => card(c, s.tone))}</div>
      </li>)}
      <li className="cmap-stage t-final"><div className="cmap-head"><b>{stages.length + 1}</b><div><h4>Simulacro final</h4><p>Cuando te sientas lista o listo, mídete como el día del examen.</p></div></div><div className="cmap-grid">{card(timed, "final")}</div></li>
    </ol>
  </div>;
}
