import { BookOpenCheck, CalendarDays, ClipboardCheck, FileCheck2, Globe, GraduationCap, Handshake, Landmark, Layers, Library, Route, ShieldCheck, Sun, Target, Users } from 'lucide-react';
import type { LibraryDoc } from '@/lib/educalex-sitemap';
import type { DocStudy, StudyIcon } from '@/lib/doc-study';

const ICON: Record<StudyIcon, typeof Sun> = {
  doc: FileCheck2, family: Users, target: Target, levels: Layers, areas: Library, pei: GraduationCap,
  rules: Handshake, council: Landmark, eval: ClipboardCheck, inclusion: BookOpenCheck, shield: ShieldCheck, route: Route,
};
const TONES = ['navy', 'teal'];

/** Infografía de estudio (22 dic 2026), estilo de la muestra de Enadis: artículos principales y cuándo se aplican en la escuela. */
export function DocStudyInfographic({ doc, study }: { doc: LibraryDoc; study: DocStudy }) {
  return <figure className="dstudy" aria-labelledby={`dstudy-${doc.id}`}>
    <header className="dstudy-head">
      <p className="dstudy-brand"><Sun aria-hidden="true" /> EDUCALEX<span>.CO</span></p>
      <p className="dstudy-slogan">Formación docente para la excelencia</p>
      <h2 id={`dstudy-${doc.id}`} className="dstudy-title">{doc.title}</h2>
      <p className="dstudy-lema">{study.lema}</p>
    </header>
    <ul className="dstudy-grid">{study.articulos.map((a, i) => { const Icon = ICON[a.icon];
      return <li key={`${a.art}-${a.tema}`} className={`tone-${TONES[i % 2]}`}>
        <span className="dstudy-icon"><Icon aria-hidden="true" /></span>
        <div><p className="dstudy-pill"><b>{a.art}</b> | {a.tema}</p><p className="dstudy-text">{a.dice}</p></div>
      </li>; })}</ul>
    {(() => { const t = study.modo === "como" ? "¿Cómo se aplica en la institución?" : "¿Cuándo se aplica en la escuela?"; return <section className="dstudy-when" aria-label={t}>
      <h3><CalendarDays aria-hidden="true" /> {t}</h3>
      <ol>{study.momentos.map((m, i) => <li key={m.cuando}><span className="dstudy-n">{i + 1}</span><div><strong>{m.cuando}</strong><p>{m.que}</p><small>{m.arts}</small></div></li>)}</ol>
    </section>; })()}
    <footer className="dstudy-foot">
      <p><b>Fuente:</b> {study.fuente}</p>
      <p className="dstudy-web"><Globe aria-hidden="true" /> www.educalex.co</p>
    </footer>
    <figcaption className="dstudy-cap">Infografía EDUCALEX con fines de estudio. No reemplaza la lectura del texto oficial ni de sus modificaciones.</figcaption>
  </figure>;
}
