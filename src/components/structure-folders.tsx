import { Fragment, useEffect, useState } from "react";
import { ArrowRight, BookHeart, BookOpen, Brain, Calculator, Cpu, FlaskConical, Folder, Gift, Globe2, GraduationCap, HeartHandshake, Landmark, Languages, Layers, Lightbulb, Music, Palette, PenLine, Scale, Baby, School, Users, type LucideIcon } from "lucide-react";
import { carpetasOf, outlineOf, type OutlineComponent } from "@/lib/public-bank-data";
import type { SimulationProfile } from "@/lib/simulation-types";

const ICON: Record<string, LucideIcon> = { matematicas: Calculator, lengua: BookOpen, naturales: FlaskConical, ingles: Languages, sociales: Globe2, economicas: Landmark, filosofia: Lightbulb, artistica: Palette, tecnologia: Cpu, etica: Scale, religion: BookHeart, "educacion-fisica": Music, preescolar: Baby, primaria: School, orientador: HeartHandshake };
type Part = { title: string; count: number };

function short(label: string, prefix: string) {
  let t = label.startsWith(prefix + " · ") ? label.slice(prefix.length + 3) : label;
  const cut = Math.max(t.lastIndexOf(" · "), t.lastIndexOf(": "));
  if (cut >= 0) t = t.slice(cut + (t[cut + 1] === "·" ? 3 : 2));
  return t.charAt(0).toUpperCase() + t.slice(1);
}
/** Competencias de una carpeta: las de sus preguntas, o los nombres de sus subcarpetas. */
function partsOf(c: OutlineComponent, own = false): Part[] {
  const cs = own ? null : carpetasOf(c);
  if (cs) return cs.map(x => ({ title: x.title, count: x.count }));
  const acc = new Map<string, number>();
  for (const b of c.blocks) for (const [k, n] of b.parts ?? []) { const s = short(k, c.title); acc.set(s, (acc.get(s) ?? 0) + n); }
  const out = [...acc.entries()].map(([title, count]) => ({ title, count }));
  return out.length >= 2 && out.every(p => p.count >= 5) ? out : [];
}
const COMMON = ["Lectura crítica", "Razonamiento cuantitativo", "Competencias blandas"];
const isPsi = (t: string) => t.startsWith("Prueba psicotécnica");

function Node({ icon: Icon, title, count, tone, children }: { icon: LucideIcon; title: string; count: number; tone: string; children?: React.ReactNode }) {
  return <div className={`sor-node tone-${tone}`}>
    <div className="sor-node-top"><Icon aria-hidden="true" /><strong>{title}</strong><b>{count}</b></div>
    {children}
  </div>;
}
const Chips = ({ parts }: { parts: Part[] }) => <ul className="sor-chips">{parts.map(p => <li key={p.title}>{p.title} <b>{p.count}</b></li>)}</ul>;
const Arrow = () => <ArrowRight className="sor-arrow" aria-hidden="true" />;

/** Organizador gráfico de la práctica en EDUCALEX (Enadis, 21 dic 2026): resumido, una carpeta por componente. */
export function StructureFolders({ profile, compra = false }: { profile: SimulationProfile; compra?: boolean }) {
  const comps = outlineOf(profile);
  const areas = comps.filter(c => c.group === "areas" && carpetasOf(c));
  const [sel, setSel] = useState<string | null>(null);
  useEffect(() => { if (!compra) return; try { const v = localStorage.getItem("educalex-area-elegida"); if (v && areas.some(a => a.id === v)) setSel(v); } catch { /* sin almacenamiento */ } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (comps.length === 0) return null;

  if (profile === "ingreso-docente" && areas.length) {
    const ref = carpetasOf(areas[0]!)!;
    const common = ref.filter(c => COMMON.includes(c.title));
    const psi = ref.find(c => isPsi(c.title));
    const bl = common.find(c => c.title === "Competencias blandas");
    const blandas = bl ? partsOf(bl, true) : [];
    const nCommon = common.reduce((n, c) => n + c.count, 0), nPsi = psi?.count ?? 0;
    const free = 10, total = areas[0]!.count;
    const nSpec = total - free - nCommon - nPsi;
    const cur = areas.find(a => a.id === sel);
    const spec = cur ? carpetasOf(cur)!.filter(c => !COMMON.includes(c.title) && !isPsi(c.title)).map(c => ({ title: c.title, count: c.count })) : [];
    return <div className={`pst-block sor${compra ? " is-compra" : ""}`} aria-labelledby="sor-title">
      <h3 id="sor-title"><Layers aria-hidden="true" /> {compra ? "Cada carpeta de área que recibes" : "Así está organizada cada carpeta de área"}</h3>
      <p className="sor-lead">Cada una de las <strong>{areas.length} áreas</strong> tiene <strong>{total} preguntas</strong>, con la misma estructura:</p>
      <div className="sor-flow">
        <Node icon={Gift} title="Prueba gratis" count={free} tone="a" />
        <Arrow />
        <Node icon={BookOpen} title="Componentes comunes" count={nCommon} tone="b">
          <Chips parts={common.map(c => ({ title: c.title, count: c.count }))} />
          {blandas.length > 0 && <small>Blandas: {blandas.map(p => `${p.title} ${p.count}`).join(" · ")}</small>}
        </Node>
        <Arrow />
        <Node icon={GraduationCap} title="Saberes específicos del área" count={nSpec} tone="c">
          <small>Conocimientos disciplinares y competencias pedagógicas (planeación, desarrollo y seguimiento de la práctica).</small>
        </Node>
        <Arrow />
        <Node icon={Brain} title="Prueba psicotécnica" count={nPsi} tone="d" />
      </div>
      <p className="sor-sub">Toca un área para ver sus saberes específicos:</p>
      <ul className="sor-areas">{areas.map(a => { const I = ICON[a.id] ?? Folder, on = a.id === sel;
        return <li key={a.id}><button type="button" aria-pressed={on} className={on ? "is-on" : ""} onClick={() => setSel(on ? null : a.id)}><I aria-hidden="true" />{a.title}</button></li>; })}</ul>
      {cur && <div className="sor-detail" aria-live="polite"><strong>{cur.title} · saberes específicos ({spec.reduce((n, p) => n + p.count, 0)} preguntas)</strong><Chips parts={spec} /></div>}
      {!compra && <small className="sor-note">Es la organización de la práctica en EDUCALEX, no la distribución oficial de la CNSC.</small>}
    </div>;
  }

  const main = comps.filter(c => c.group !== "areas");
  const tones = ["b", "c", "e", "d"];
  return <div className={`pst-block sor${compra ? " is-compra" : ""}`} aria-labelledby="sor-title">
    <h3 id="sor-title"><Layers aria-hidden="true" /> {compra ? "Lo que recibes al comprar" : "Así está organizada tu práctica en EDUCALEX"}</h3>
    <p className="sor-lead"><strong>{main.reduce((n, c) => n + c.count, 0)} preguntas</strong> en {main.length} carpetas:</p>
    <div className="sor-flow">
      {main.map((c, i) => { const P = partsOf(c); const I = isPsi(c.title) ? Brain : c.id === "blandas" ? Users : c.id === "cargo" ? School : c.id === "practica" ? PenLine : BookOpen;
        return <Fragment key={c.id}>{i > 0 && <Arrow />}<Node icon={I} title={c.title.replace(/^Prueba psicotécnica: competencias comportamentales$/, "Prueba psicotécnica")} count={c.count} tone={tones[i % 4]!}>{P.length > 0 && <Chips parts={P} />}</Node></Fragment>; })}
    </div>
    {areas.length > 0 && (profile !== "rector" || compra) && <>
      {profile === "rector" ? <p className="sor-sub">Carpeta del cargo: Director rural, con la misma estructura (10 preguntas gratis y 400 con la preparación).</p> : <p className="sor-sub">Pruebas por área: {areas.length} áreas con las mismas preguntas de ingreso docente{(() => { const con = areas.filter(x => carpetasOf(x)!.some(c => c.title === "Prueba pedagógica de ascenso")).map(x => x.title); return con.length ? `; ${con.join(", ")} suman además la carpeta «Prueba pedagógica de ascenso»` : ""; })()}. Toca un área para ver sus carpetas:</p>}
      <ul className="sor-areas">{areas.map(a => { const I = ICON[a.id] ?? Folder, on = a.id === sel;
        return <li key={a.id}><button type="button" aria-pressed={on} className={on ? "is-on" : ""} onClick={() => setSel(on ? null : a.id)}><I aria-hidden="true" />{a.title}</button></li>; })}</ul>
      {(() => { const cur = areas.find(a => a.id === sel); if (!cur) return null; const cs = carpetasOf(cur)!;
        return <div className="sor-detail" aria-live="polite"><strong>{cur.title} · {cur.count} preguntas</strong><Chips parts={cs.map(c => ({ title: c.title, count: c.count }))} /></div>; })()}
    </>}
    {!compra && <small className="sor-note">Es la organización de la práctica en EDUCALEX, no la distribución oficial de la CNSC.</small>}
  </div>;
}
