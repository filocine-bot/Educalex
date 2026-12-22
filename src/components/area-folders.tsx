import { useEffect, useRef, useState, type ReactNode } from "react";
import { BookOpen, Calculator, FlaskConical, Folder, FolderOpen, Globe2, HeartHandshake, Landmark, Languages, Lightbulb, Music, Palette, Cpu, Scale, BookHeart, Baby, School, Users, type LucideIcon } from "lucide-react";
import { carpetasOf, type CarpetaComponent, type OutlineComponent } from "@/lib/public-bank-data";

const AREA_ICON: Record<string, LucideIcon> = { matematicas: Calculator, lengua: BookOpen, naturales: FlaskConical, ingles: Languages, sociales: Globe2, economicas: Landmark, filosofia: Lightbulb, artistica: Palette, tecnologia: Cpu, etica: Scale, religion: BookHeart, "educacion-fisica": Music, preescolar: Baby, primaria: School, orientador: HeartHandshake, blandas: Users, comportamentales: HeartHandshake, generales: BookOpen, cargo: School };
const KEY = "educalex-area-elegida";
const KEY_COMP = "educalex-carpeta-elegida";

/**
 * Una carpeta por área (Enadis, 19 dic 2026). Al pasar el cursor (o enfocar) se ven sus competencias;
 * al elegirla se abren sus carpetas. El área elegida se recuerda para entrar directo la próxima vez.
 */
export function AreaFolders({ areas, renderCarpeta, kind = "area" }: { areas: OutlineComponent[]; renderCarpeta: (c: CarpetaComponent, area: OutlineComponent) => ReactNode; kind?: "area" | "componente" }) {
  const withCarpetas = areas.map(a => ({ a, cs: carpetasOf(a) ?? [] })).filter(x => x.cs.length > 0);
  const [sel, setSel] = useState<string | null>(kind === "componente" && withCarpetas.length === 1 ? withCarpetas[0]!.a.id : null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try { const v = localStorage.getItem(kind === "area" ? KEY : KEY_COMP); if (v && withCarpetas.some(x => x.a.id === v)) setSel(v); } catch { /* sin almacenamiento */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (withCarpetas.length === 0) return null;
  const choose = (id: string) => {
    setSel(id);
    try { localStorage.setItem(kind === "area" ? KEY : KEY_COMP, id); } catch { /* sin almacenamiento */ }
    requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const cur = withCarpetas.find(x => x.a.id === sel);
  return <div className="area-folders">
    <p className="area-folders-hint">{kind === "area" ? "Elige tu área. Pasa el cursor sobre la carpeta para ver sus competencias." : "Pasa el cursor sobre la carpeta para ver sus competencias; tócala para abrirlas."}</p>
    <div className="area-folder-grid" role="list">
      {withCarpetas.map(({ a, cs }) => {
        const Icon = AREA_ICON[a.id] ?? Folder;
        const total = cs.reduce((n, c) => n + c.count, 0);
        const on = a.id === sel;
        return <button key={a.id} type="button" role="listitem" className={`area-folder${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => choose(a.id)}>
          <span className="area-folder-tab" aria-hidden="true" />
          <span className="area-folder-head">{on ? <FolderOpen aria-hidden="true" /> : <Icon aria-hidden="true" />}<strong>{a.title}</strong></span>
          <small>{total} preguntas · {cs.length} {cs.length === 1 ? "carpeta" : "carpetas"}</small>
          <ul className="area-folder-comps" aria-label={`Competencias de ${a.title}`}>
            {cs.map(c => <li key={c.id}><span>{c.title}</span><b>{c.count}</b></li>)}
          </ul>
        </button>;
      })}
    </div>
    <div ref={panel} className="area-folder-panel">
      {cur
        ? <><h4 className="exam-group">Carpetas de {cur.a.title} · {cur.cs.reduce((n, c) => n + c.count, 0)} preguntas</h4>
          <div className="exam-grid">{cur.cs.map(c => renderCarpeta(c, cur.a))}</div></>
        : <p className="area-folder-empty">{kind === "area" ? "Aún no eliges área: toca una carpeta para abrir sus competencias." : "Toca una carpeta para abrir sus competencias."}</p>}
    </div>
  </div>;
}

const KEY_CARGO = "educalex-cargo-elegido";
/**
 * Rector (Enadis, 21 dic 2026): dos carpetas generales, una por cargo: Rector y Director rural.
 * Al elegir una se abre su contenido; la elección se recuerda.
 */
export function CargoFolders({ cargos }: { cargos: { id: string; title: string; count: number; carpetas: number; content: ReactNode }[] }) {
  const [sel, setSel] = useState(cargos[0]?.id ?? "");
  useEffect(() => {
    try { const v = localStorage.getItem(KEY_CARGO); if (v && cargos.some(c => c.id === v)) setSel(v); } catch { /* sin almacenamiento */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const choose = (id: string) => { setSel(id); try { localStorage.setItem(KEY_CARGO, id); } catch { /* sin almacenamiento */ } };
  const cur = cargos.find(c => c.id === sel) ?? cargos[0];
  return <div className="area-folders cargo-folders">
    <p className="area-folders-hint">Elige el cargo al que te presentas: cada carpeta tiene su propia preparación.</p>
    <div className="area-folder-grid" role="list">
      {cargos.map(c => { const on = c.id === cur?.id; const Icon = c.id === "director-rural" ? School : Users;
        return <button key={c.id} type="button" role="listitem" className={`area-folder${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => choose(c.id)}>
          <span className="area-folder-tab" aria-hidden="true" />
          <span className="area-folder-head">{on ? <FolderOpen aria-hidden="true" /> : <Icon aria-hidden="true" />}<strong>{c.title}</strong></span>
          <small>{c.count} preguntas · {c.carpetas} {c.carpetas === 1 ? "carpeta" : "carpetas"}</small>
        </button>; })}
    </div>
    {cur && <div className="area-folder-panel cargo-panel">{cur.content}</div>}
  </div>;
}
