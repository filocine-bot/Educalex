import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { BookOpen, Building2, CheckCircle2, Clock3, Compass, Lightbulb, ListChecks, PlayCircle, ShieldCheck, Target } from 'lucide-react';
import { getPage, type LibraryDoc } from '@/lib/educalex-sitemap';
import { librarySource, libraryStudyNotes } from '@/lib/library-view';
import { videoThemes } from '@/lib/official-videos';
import { keyPointsFor } from '@/lib/doc-key-points';
import { applyFor } from '@/lib/doc-apply';

/** Temáticas de la videoteca relacionadas con cada categoría de la biblioteca. */
const videoThemeByCategory: Record<string, string[]> = {
  'Inclusión': ['inclusion', 'lsc'],
  'Convivencia': ['convivencia', 'socioemocional'],
  'Gestión institucional': ['integral', 'evaluacion'],
  'Políticas educativas': ['rural', 'etnoeducacion', 'integral'],
  'Legislación educativa': ['evaluacion'],
};

export function relatedVideoThemes(doc: LibraryDoc) {
  const ids = videoThemeByCategory[doc.categoria] ?? [];
  return videoThemes.filter(t => ids.includes(t.id));
}

const CARD_ICONS = [Lightbulb, Target, ShieldCheck, ListChecks, Building2, Compass, BookOpen, CheckCircle2];
const TONES = ['t1', 't2', 't3', 't4', 't5', 't6'];

/**
 * Infografía de una ficha de la biblioteca (Enadis, 21 dic 2026): encabezado, «Qué contiene» con tarjetas de colores
 * por artículo, «Cómo se aplica» como ruta numerada, «Para el concurso» y fuente. Diseño propio de EDUCALEX; usa solo
 * datos verificados de la ficha (doc-key-points y doc-apply): no agrega contenido normativo nuevo.
 */
export function DocInfographic({ doc }: { doc: LibraryDoc }) {
  const notes = libraryStudyNotes(doc);
  const source = librarySource(doc);
  const themes = relatedVideoThemes(doc);
  const key = keyPointsFor(doc.id);
  const steps = applyFor(doc.id);
  const [tab, setTab] = useState<'c' | 'a'>('c');
  return <figure className={`dinf show-${tab}`} aria-labelledby={`info-title-${doc.id}`}>
    <header className="dinf-head">
      <span className="dinf-kicker">{doc.categoria}</span>
      <strong id={`info-title-${doc.id}`}>{doc.title}</strong>
      <span className="dinf-chips"><em>{doc.tipo}</em>{doc.anio && <em>{doc.anio}</em>}<em>{doc.entidad}</em></span>
      <p>{doc.descripcion}</p>
    </header>
    <div className="dinf-tabs" role="tablist" aria-label="Partes de la infografía">
      <button type="button" role="tab" aria-selected={tab === 'c'} className={tab === 'c' ? 'is-on' : ''} onClick={() => setTab('c')}><BookOpen aria-hidden="true" /> Qué contiene</button>
      <button type="button" role="tab" aria-selected={tab === 'a'} className={tab === 'a' ? 'is-on' : ''} onClick={() => setTab('a')}><Compass aria-hidden="true" /> Cómo se aplica</button>
    </div>
    <div className="dinf-body">
      <section className="dinf-col dinf-contains">
        <h4 className="dinf-band b-blue"><BookOpen aria-hidden="true" /> ¿Qué contiene?</h4>
        {key ? <ul className="dinf-cards">{key.points.map((p, i) => { const Icon = CARD_ICONS[i % CARD_ICONS.length]!;
          return <li key={p.label} className={TONES[i % TONES.length]}><span className="dinf-ic"><Icon aria-hidden="true" /></span><div><p className="dinf-row"><strong>{p.label}</strong><b className="dinf-art">{p.source}</b></p><span>{p.text}</span></div></li>; })}</ul>
          : <p className="dinf-plain">{doc.nombreOficial}</p>}
        {key?.groups?.map(g => <details key={g.title} className="dinf-group"><summary>{g.title} <small>{g.source}</small></summary>
          {g.ordered
            ? <ol className="dinf-mini-steps">{g.items.map(it => <li key={it.name}><strong>{it.name}</strong>{it.text && <span>{it.text}</span>}</li>)}</ol>
            : <ul className={g.items.some(it => it.text) ? 'dinf-gcards' : 'dinf-gchips'}>{g.items.map(it => <li key={it.name}><strong>{it.name}</strong>{it.text && <span>{it.text}</span>}</li>)}</ul>}
        </details>)}
      </section>
      <section className="dinf-col dinf-applies">
        <h4 className="dinf-band b-green"><Compass aria-hidden="true" /> ¿Cómo se aplica?</h4>
        {steps ? <ol className="dinf-route">{steps.map((st, i) => <li key={st.name}><span className="dinf-n">{i + 1}</span><div><strong>{st.name}</strong><span>{st.text}</span><small>{st.source}</small></div></li>)}</ol>
          : <p className="dinf-plain">{notes.application}</p>}
        {key && <div className="dinf-exam"><h5><Target aria-hidden="true" /> ¡Atención! Para el concurso</h5><ul>{key.forExam.map(t => <li key={t}>{t}</li>)}</ul></div>}
      </section>
    </div>
    <details className="dinf-more"><summary>Fuente oficial y dónde estudiarla</summary>
    <footer className="dinf-foot">
      <div><h5><PlayCircle aria-hidden="true" /> Estúdialo en EDUCALEX</h5>
        <ul>{doc.related.map(to => <li key={to}><Link to={to}>{getPage(to)?.title ?? to}</Link></li>)}
          {themes.map(t => <li key={t.id}><Link to="/biblioteca/videos" hash={t.id}>Videos: {t.title}</Link></li>)}</ul></div>
      <div><h5><ShieldCheck aria-hidden="true" /> Fuente y vigencia</h5>
        <p className={doc.fuenteConsultada ? 'dinf-ok' : 'dinf-pending'}>{doc.fuenteConsultada ? <><CheckCircle2 aria-hidden="true" /> Fuente oficial consultada</> : <><Clock3 aria-hidden="true" /> Fuente por verificar</>}</p>
        {source && <p><a href={source.url} target="_blank" rel="noopener noreferrer">{source.kind === 'pdf' ? 'Abrir el PDF oficial' : 'Abrir el texto oficial'}</a></p>}
        <p className="dinf-small">Confirma siempre la vigencia y las modificaciones en el texto oficial.</p></div>
    </footer></details>
    <figcaption className="dinf-small">Infografía EDUCALEX elaborada con los datos verificados de la ficha. No reemplaza la lectura del texto oficial.</figcaption>
  </figure>;
}
