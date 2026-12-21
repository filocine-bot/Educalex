import { useState } from "react";
import { BookHeart, BookOpen, Brain, Calculator, ChevronDown, Cpu, FlaskConical, Folder, FolderOpen, FolderTree, Globe2, GraduationCap, HeartHandshake, Landmark, Languages, Lightbulb, Music, Palette, PenLine, Scale, Baby, School, Users, type LucideIcon } from "lucide-react";
import { carpetasOf, outlineOf, type OutlineComponent } from "@/lib/public-bank-data";
import type { SimulationProfile } from "@/lib/simulation-types";

const ICON: Record<string, LucideIcon> = { lectura: BookOpen, cuantitativo: Calculator, generales: BookOpen, blandas: Users, psicotecnica: Brain, comportamentales: Brain, cargo: School, ensenar: PenLine, evaluar: GraduationCap, practica: PenLine, carrera: GraduationCap, matematicas: Calculator, lengua: BookOpen, naturales: FlaskConical, ingles: Languages, sociales: Globe2, economicas: Landmark, filosofia: Lightbulb, artistica: Palette, tecnologia: Cpu, etica: Scale, religion: BookHeart, "educacion-fisica": Music, preescolar: Baby, primaria: School, orientador: HeartHandshake };

type Part = { title: string; count: number };
type Sub = { title: string; count: number; blocks: number; parts: Part[] };

/** Nombre corto de una competencia: lo que sigue al último «·» o «:», con mayúscula inicial. */
function short(label: string, prefix: string) {
  let t = label.startsWith(prefix + " · ") ? label.slice(prefix.length + 3) : label;
  const cut = Math.max(t.lastIndexOf(" · "), t.lastIndexOf(": "));
  if (cut >= 0) t = t.slice(cut + (t[cut + 1] === "·" ? 3 : 2));
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/** Competencias de un grupo de bloques; solo se muestran si están bien definidas (2 o más, con 5 preguntas o más cada una). */
function partsOf(blocks: OutlineComponent["blocks"], prefix: string): Part[] {
  const acc = new Map<string, number>();
  for (const b of blocks) for (const [k, n] of b.parts ?? []) { const s = short(k, prefix); acc.set(s, (acc.get(s) ?? 0) + n); }
  const out = [...acc.entries()].map(([title, count]) => ({ title, count }));
  return out.length >= 2 && out.every(p => p.count >= 5) && !out.some(p => p.title.toLowerCase() === prefix.toLowerCase()) ? out : [];
}

function subsOf(c: OutlineComponent): { subs: Sub[]; free: number } {
  const cs = carpetasOf(c);
  const free = c.blocks.filter(b => /Prueba gratis$/.test(b.label)).reduce((n, b) => n + b.count, 0);
  if (cs) return { free, subs: cs.map(x => ({ title: x.title, count: x.count, blocks: x.blocks.length, parts: partsOf(x.blocks, x.title) })) };
  const parts = partsOf(c.blocks, c.title);
  if (parts.length) return { free, subs: parts.map(p => ({ title: p.title, count: p.count, blocks: 0, parts: [] })) };
  return { free, subs: [{ title: c.title, count: c.count, blocks: c.blocks.length, parts: [] }] };
}

const GROUPS: { key: string; title: string; pick: (c: OutlineComponent) => boolean }[] = [
  { key: "comunes", title: "Componentes comunes", pick: c => c.group === "comunes" && c.id !== "psicotecnica" && c.id !== "cargo" },
  { key: "pedagogicas", title: "Competencias pedagógicas y del cargo", pick: c => (c.group === "pedagogicas" || c.id === "cargo") && c.id !== "comportamentales" },
  { key: "psico", title: "Prueba psicotécnica", pick: c => c.id === "psicotecnica" || c.id === "comportamentales" },
  { key: "areas", title: "Pruebas por área disciplinar", pick: c => c.group === "areas" },
];

/**
 * Carpetas de la estructura de la prueba (Enadis, 21 dic 2026): cada carpeta se abre al tocarla y muestra
 * las competencias o subcarpetas que contiene, con su número de preguntas y de bloques.
 */
export function StructureFolders({ profile }: { profile: SimulationProfile }) {
  const comps = outlineOf(profile);
  const [open, setOpen] = useState<string | null>(null);
  if (comps.length === 0) return null;
  return <div className="pst-block sfo" aria-labelledby="sfo-title">
    <h3 id="sfo-title"><FolderTree aria-hidden="true" /> Qué contiene cada carpeta en EDUCALEX</h3>
    <p className="sfo-hint">Toca una carpeta para ver sus competencias y el número de preguntas.</p>
    {GROUPS.map(g => {
      const list = comps.filter(g.pick);
      if (list.length === 0) return null;
      return <section key={g.key} className="sfo-group">
        <h4>{g.title}</h4>
        <ul className="sfo-grid">
          {list.map(c => {
            const { subs, free } = subsOf(c);
            const total = subs.reduce((n, s) => n + s.count, 0);
            const id = `${g.key}-${c.id}`, on = open === id, Icon = ICON[c.id] ?? Folder;
            return <li key={c.id} className={`sfo-item${on ? " is-open" : ""}`}>
              <button type="button" className="sfo-folder" aria-expanded={on} aria-controls={`sfo-${id}`} onClick={() => setOpen(on ? null : id)}>
                {on ? <FolderOpen aria-hidden="true" /> : <Icon aria-hidden="true" />}
                <span className="sfo-name"><strong>{c.title}</strong><small>{total} preguntas{free > 0 ? ` + ${free} gratis` : ""}{subs.length > 1 ? ` · ${subs.length} carpetas` : ""}</small></span>
                <ChevronDown className="sfo-chev" aria-hidden="true" />
              </button>
              {on && <div id={`sfo-${id}`} className="sfo-panel">
                <table>
                  <thead><tr><th scope="col">{subs.length > 1 ? "Carpeta o competencia" : "Contenido"}</th><th scope="col">Preguntas</th></tr></thead>
                  <tbody>
                    {subs.map(s => <tr key={s.title}>
                      <td><span className="sfo-sub">{s.title}</span>
                        {s.parts.length > 0 && <ul className="sfo-parts">{s.parts.map(p => <li key={p.title}>{p.title} <b>{p.count}</b></li>)}</ul>}
                        {s.blocks > 1 && <small className="sfo-blocks">{s.blocks} bloques</small>}</td>
                      <td>{s.count}</td>
                    </tr>)}
                    {free > 0 && <tr className="is-free"><td>Prueba gratis (abierta)</td><td>{free}</td></tr>}
                    <tr className="is-total"><th scope="row">Total</th><td>{total + free}</td></tr>
                  </tbody>
                </table>
                {c.what && subs.length > 1 && <p className="sfo-what">{c.what}</p>}
              </div>}
            </li>;
          })}
        </ul>
      </section>;
    })}
    <small>Es la organización de la práctica en EDUCALEX, no la distribución oficial de la CNSC.</small>
  </div>;
}
