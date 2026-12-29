import { useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, ChevronDown, FolderOpen, Lock, Play, XCircle, type LucideIcon } from "lucide-react";
import { QuestionFigureView } from "@/components/question-figure";
import type { PracticeQuestion } from "@/lib/simulation-types";

/**
 * Carpeta que se puede explorar antes de pagar (pedido por Enadis, 29 dic 2026): al tocarla se despliega
 * qué se practica, sus bloques y, si hay una pregunta gratuita de esa competencia, un ejemplo para responder.
 * Solo usa preguntas que ya son públicas; las pagadas nunca llegan al navegador.
 */
export type FolderInfo = { id: string; title: string; count: number; blocks: { id: string; label: string; count: number }[] };

const WHAT: [RegExp, string][] = [
  [/^lectura crítica/i, "Comprender textos, reconocer la intención de quien escribe y evaluar argumentos."],
  [/^razonamiento cuantitativo/i, "Interpretar tablas, porcentajes y promedios para tomar decisiones."],
  [/^(psicotécnica · |prueba psicotécnica)/i, "Situaciones para elegir la actuación más pertinente, sin salirte de tu función."],
  [/^competencias blandas/i, "Liderazgo, ética, trabajo en equipo y ciudadanía en situaciones del colegio."],
  [/^(liderazgo|ética$|trabajo en equipo|ciudadanía|negociación|relaciones|compromiso|iniciativa|orientación al logro)/i, "Situaciones del colegio en las que decides cómo actuar."],
  [/^gestión directiva/i, "PEI, gobierno escolar, planeación y mejoramiento institucional."],
  [/^gestión académica/i, "Currículo, evaluación, seguimiento y acompañamiento a docentes."],
  [/^gestión administrativa/i, "Recursos, matrícula, talento humano y apoyo a lo pedagógico."],
  [/^gestión comunitaria/i, "Familias, convivencia, inclusión y relación con la comunidad."],
  [/^simulacro con tiempo/i, "40 preguntas cronometradas, como el día del examen, con tu resultado al final."],
  [/^planeación|didáctica/i, "Planear y enseñar los contenidos según el grupo y el contexto."],
  [/^(evaluación|seguimiento)/i, "Evaluar para aprender, retroalimentar y ajustar la enseñanza."],
  [/^(inclusión|desarrollo de la práctica)/i, "Decisiones de aula que atienden la diversidad y el contexto."],
];
const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const clean = (s: string) => plain(s).replace(/^(prueba gratis · |psicotecnica · |prueba psicotecnica · )/, "");

/** Pregunta gratuita que corresponde a la carpeta, si existe. */
export function sampleFor(title: string, pool: PracticeQuestion[]): PracticeQuestion | undefined {
  const t = clean(title), psi = /^psicotecnica/.test(plain(title));
  return pool.find(q => {
    const c = plain(q.competency).replace(/^prueba gratis · /, "");
    if (psi !== /^prueba psicotecnica/.test(c) && (psi || /^prueba psicotecnica/.test(c)) && !/^prueba psicotecnica/.test(t)) return false;
    return c.includes(t) || (t === "competencias blandas" && c.startsWith("blandas"));
  });
}

export function FolderPanel({ folder, pool, actions, locked = true }: { folder: FolderInfo; pool: PracticeQuestion[]; actions?: ReactNode; locked?: boolean }) {
  const q = useMemo(() => sampleFor(folder.title, pool), [folder.title, pool]);
  const what = WHAT.find(([r]) => r.test(folder.title))?.[1] ?? `Casos y preguntas de ${folder.title.toLowerCase()}, con el contexto del aula.`;
  return <div className="folder-panel">
    <p className="folder-what"><strong>Qué practicas:</strong> {what}</p>
    <ul className="folder-blocks" aria-label={`Bloques de ${folder.title}`}>{folder.blocks.map((b, i) => <li key={b.id}><span>Bloque {i + 1}</span><b>{b.count} preguntas</b>{locked && <Lock aria-label="Se habilita con el pago" />}</li>)}</ul>
    <p className="folder-each"><CheckCircle2 aria-hidden="true" /> Cada pregunta trae su explicación y la norma o el referente.</p>
    {q && <Sample q={q} />}
    {actions && <div className="folder-actions">{actions}</div>}
  </div>;
}

function Sample({ q }: { q: PracticeQuestion }) {
  const [pick, setPick] = useState<number | null>(null);
  return <div className="folder-sample">
    <p className="folder-sample-tag">Ejemplo gratis · respóndelo</p>
    {q.title && <p className="folder-sample-title">{q.title}</p>}
    {q.context && <p className="folder-sample-ctx">{q.context}</p>}
    {q.figure && <QuestionFigureView f={q.figure} />}
    <p className="folder-sample-q">{q.prompt}</p>
    <div className="folder-sample-ops">{q.options.map((o, i) => <button key={i} type="button" disabled={pick !== null} onClick={() => setPick(i)} className={pick === null ? "" : i === q.correct ? "is-correct" : i === pick ? "is-wrong" : "is-dim"}><b>{"ABCD"[i]}</b><span>{o}</span></button>)}</div>
    {pick !== null && <div role="status" className="folder-sample-fb"><p><strong>{pick === q.correct ? <><CheckCircle2 aria-hidden="true" /> ¡Correcto!</> : <><XCircle aria-hidden="true" /> La correcta es la {"ABCD"[q.correct]}</>}</strong></p><p>{q.explanation}</p><small>{q.reference}</small></div>}
  </div>;
}

export function FolderTile({ folder, icon: Icon, tone, owned, to, pool, actions, title }: { folder: FolderInfo; icon: LucideIcon; tone: string; owned: boolean; to: string; pool: PracticeQuestion[]; actions?: ReactNode; title?: string }) {
  const [open, setOpen] = useState(false);
  const n = folder.blocks.length;
  const head = <><strong>{title ?? folder.title}</strong><small>{folder.count} preguntas · {n} {n === 1 ? "bloque" : "bloques"}</small></>;
  // Con la preparación pagada, la carpeta abre directamente el simulacro.
  if (owned) return <Link to={to} className={`exam-tile tone-${tone}`}><Icon aria-hidden="true" />{head}</Link>;
  return <>
    <button type="button" className={`exam-tile tone-${tone} is-folder${open ? " is-open" : ""}`} aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? <FolderOpen aria-hidden="true" /> : <Icon aria-hidden="true" />}{head}<ChevronDown className="folder-chev" aria-hidden="true" /></button>
    {open && <FolderPanel folder={folder} pool={pool} actions={actions} />}
  </>;
}

/** Invitación a la prueba gratis, siempre a la vista sobre las carpetas. */
export function TrialBanner({ text, onStart }: { text: string; onStart: () => void }) {
  return <div className="trial-banner"><p><strong>Prueba gratis · 10 preguntas</strong><span>{text}</span></p><button type="button" className="h2-btn h2-btn-gold" onClick={onStart}><Play aria-hidden="true" /> Iniciar prueba gratis</button></div>;
}
