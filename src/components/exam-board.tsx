import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, BarChart3, BookOpen, ListChecks, MessageCircleQuestion, Sparkles, FlaskConical, Languages, Globe2, Calculator, CheckCircle2, Clock3, GraduationCap, HeartHandshake, Lock, PenLine, RotateCcw, Scale, School, Users, XCircle, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/components/account-session";
import { useMyPremium } from "@/components/premium-purchase";
import { PracticeGame } from "@/components/practice-game";
import { ProfilePayButton } from "@/components/direct-pay";
import { getLibraryDoc } from "@/lib/educalex-sitemap";
import { errorMap, PREMIUM_LOCKED } from "@/lib/game-rules";
import { CASOS_SIMULADOS, GROUP_LABEL, areaGroupLabel } from "@/lib/exam-labels";
import { publicBank, areaCarpetas, carpetasOf, outlineOf, type CarpetaComponent, type OutlineBlock, type OutlineComponent } from "@/lib/public-bank-data";
import { getPaidBlock } from "@/lib/paid-questions.functions";
import { getPaidAttempts, startBlockAttempt } from "@/lib/paid-attempts.functions";
import { MAX_PAID_ATTEMPTS, type PaidAttempts } from "@/lib/paid-attempts";
import { AreaFolders } from "@/components/area-folders";
import { AreaBar, AreaPicker, useMyArea } from "@/components/area-picker";
import { FolderPanel } from "@/components/folder-tile";
import { DR_GROUPS, DR_NOTE, drGroupOf } from "@/lib/director-rural-groups";
import { TRIAL_PART } from "@/lib/trial-parts";
import { QuestionFigureView } from "@/components/question-figure";
import { CONCURSO_NAME } from "@/lib/profile-names";
import { INFOGRAPHIC_PROFILES, PurchaseInfographic } from "@/components/purchase-infographic";
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-types";
import robotMini from "@/assets/educatia-robot-mini.webp";

const LETTERS = ["A", "B", "C", "D"] as const;
const ICONS: Record<string, LucideIcon> = { matematicas: Calculator, sociales: Globe2, lengua: BookOpen, naturales: FlaskConical, ingles: Languages, lectura: BookOpen, psicotecnica: HeartHandshake, orientador: HeartHandshake, cuantitativo: Calculator, blandas: Users, ensenar: GraduationCap, evaluar: PenLine, incluir: HeartHandshake, convivencia: Scale, academica: GraduationCap, acompanamiento: HeartHandshake, directiva: Users, administrativa: Calculator, practica: GraduationCap, reflexion: PenLine, carrera: Scale };
const BEST_KEY = "educalex-mejor-bloque";
const readBest = (): Record<string, number> => { try { return JSON.parse(localStorage.getItem(BEST_KEY) ?? "{}") as Record<string, number>; } catch { return {}; } };
const saveBest = (k: string, v: number) => { try { const b = readBest(); if ((b[k] ?? -1) < v) { b[k] = v; localStorage.setItem(BEST_KEY, JSON.stringify(b)); } } catch { /* sin almacenamiento */ } };

type View = { kind: "board" } | { kind: "component"; c: OutlineComponent } | { kind: "quiz"; c: OutlineComponent; b: OutlineBlock; questions: PracticeQuestion[]; review?: PracticeQuestion[] } | { kind: "timed" };

/** Preparación completa organizada como la prueba: componentes comunes y pedagógicos, en bloques cortos de práctica. */
export function ExamBoard({ profile, timed, cargo }: { profile: SimulationProfile; timed: ReactNode; cargo?: "director-rural" }) {
  const comps = useMemo(() => outlineOf(profile), [profile]);
  // Cada persona ve solo lo suyo: su área (ingreso y ascenso) o su cargo (rector o director rural).
  const areaPick = useMyArea(profile);
  const area = areaPick.area;
  const drural = comps.find(c => c.id === "director-rural");
  const shown = cargo ? comps.filter(c => c.id === cargo) : comps.filter(c => profile === "rector" ? c.group !== "areas" : !area || c.group !== "areas" || c.id === area.id);
  const premium = useMyPremium();
  const { user } = useAccount();
  // Las preguntas pagadas se piden al servidor, que vuelve a comprobar el acceso.
  const [unlimited, setUnlimited] = useState(false);
  const unlocked = !PREMIUM_LOCKED || premium.level(profile) >= 3 || unlimited;
  const [loadingBlock, setLoadingBlock] = useState("");
  const fetchBlock = useServerFn(getPaidBlock);
  const [view, setView] = useState<View>({ kind: "board" });
  const [best, setBest] = useState<Record<string, number>>({});
  const [attempts, setAttempts] = useState<PaidAttempts>({});
  const [err, setErr] = useState("");
  const load = useServerFn(getPaidAttempts);
  const begin = useServerFn(startBlockAttempt);
  const topRef = useRef<HTMLDivElement>(null);
  useEffect(() => { setBest(readBest()); }, [view]);
  // Enlace directo a una prueba: /simulacros/ingreso-docente#matematicas lleva a su tarjeta.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || !comps.some(c => c.id === id)) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(`prueba-${id}`);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus({ preventScroll: true });
      el.classList.add("is-target");
      window.setTimeout(() => el.classList.remove("is-target"), 2600);
    }, 300);
    return () => window.clearTimeout(t);
  }, [comps]);
  useEffect(() => { if (!user) return; load().then(r => { setAttempts(r.used); setUnlimited(r.unlimited); }).catch(() => {}); }, [user, load]);
  const go = (v: View) => { setErr(""); setView(v); requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  const keyOf = (b: OutlineBlock) => `${profile}:${b.id}`;
  const used = (b: OutlineBlock) => attempts[keyOf(b)] ?? 0;

  async function startBlock(c: OutlineComponent, b: OutlineBlock) {
    if (!unlimited && used(b) >= MAX_PAID_ATTEMPTS) return;
    if (!unlimited && !window.confirm(`Vas a iniciar ${c.title} · ${b.label}. Cada bloque se puede presentar ${MAX_PAID_ATTEMPTS} veces; este será tu intento ${used(b) + 1} de ${MAX_PAID_ATTEMPTS}. ¿Empezar?`)) return;
    if (!unlimited) {
      try { const r = await begin({ data: { key: keyOf(b) } }); setAttempts(r.used); setUnlimited(r.unlimited); }
      catch (e) { setErr((e as Error).message || "No se pudo iniciar el bloque."); return; }
    }
    setLoadingBlock(b.id);
    try {
      const srcId = (c as Partial<CarpetaComponent>).src ?? c.id;
      const full = comps.find(x => x.id === srcId) ?? c;
      const r = await fetchBlock({ data: { profile, component: srcId, block: full.blocks.findIndex(x => x.id === b.id) } });
      go({ kind: "quiz", c, b, questions: r.questions });
    } catch (e) { setErr((e as Error).message || "No se pudo abrir el bloque. Revisa tu conexión e inténtalo de nuevo."); }
    finally { setLoadingBlock(""); }
  }

  const tile = (c: OutlineComponent) => <Tile key={c.id} c={c} locked={!unlocked} onOpen={() => go({ kind: "component", c })} />;
  const payBox = <div className="trial-paybar"><p><strong>Preparación completa · {cargo ? "Director rural" : CONCURSO_NAME[profile]}</strong><span>{cargo ? DR_NOTE : "Desbloquea todos los componentes de la prueba. Pago único; el enlace de acceso llega a tu correo."}</span><Link to="/ingresar" className="trial-recover">¿Ya pagaste? Recupera tu acceso con el correo del pago</Link></p><ProfilePayButton profile={profile} cargo={cargo} className="h2-btn h2-btn-gold" /></div>;

  return <div ref={topRef} className="exam-board">
    {err && <p role="alert" className="exam-err">{err}</p>}
    {view.kind === "board" && <>
      {areaPick.pending ? <AreaPicker profile={profile} areas={areaPick.areas} onChoose={areaPick.choose} /> : areaPick.areas.length > 0 && <AreaBar area={area} onChange={() => areaPick.choose("")} />}
      {/* Sin la preparación completa, la página abre con la prueba gratis (antes solo mostraba bloques cerrados). */}
      {!unlocked && !areaPick.pending && <section className="trial-game exam-free" aria-label="Prueba gratis"><PracticeGame key={area?.id ?? "todas"} profile={profile} area={area} autoStart={areaPick.picked} {...(cargo ? { bank: cargo } : {})} trialOnly /></section>}
      {!areaPick.pending && !unlocked && <ExamPromo name={cargo ? "Concurso para director rural" : profile === "rector" ? "Concurso para rector" : CONCURSO_NAME[profile]} profile={profile} comps={shown} />}
      {!areaPick.pending && <div className="exam-board-head">
        <h2>{area ? `Tu preparación en ${area.title}` : "Prepárate por componentes de la prueba"}</h2>
        <p>{cargo ? "Las 400 preguntas de director rural, organizadas por competencias." : area ? "Primero, lo propio de tu área; después, lo demás que se evalúa." : GROUP_LABEL[profile].intro} Elige un componente y practica en bloques cortos.</p>
      </div>}
      {!unlocked && (!cargo && INFOGRAPHIC_PROFILES.includes(profile) ? <PurchaseInfographic profile={profile} pay={<><ProfilePayButton profile={profile} className="h2-btn h2-btn-gold" /><Link to="/ingresar" className="trial-recover">¿Ya pagaste? Recupera tu acceso con el correo del pago</Link></>} /> : payBox)}
      {areaPick.pending ? null : <>
      {area && <><h3 className="exam-group">Tu área · {area.title} · {(carpetasOf(area) ?? []).reduce((n, c) => n + c.count, 0)} preguntas</h3><div className="exam-grid">{areaCarpetas(area).map(tile)}</div></>}
      {cargo && drural && DR_GROUPS.map((g, i) => <Fragment key={g.label}><h3 className="exam-group">{g.label}</h3><div className="exam-grid">{(carpetasOf(drural) ?? []).filter(c => drGroupOf(c) === i).map(tile)}</div></Fragment>)}
      {(["comunes", "pedagogicas"] as const).map(g => { const items = shown.filter(c => c.group === g); if (items.length === 0) return null; const flat = items.filter(c => !carpetasOf(c));
        return <Fragment key={g}><h3 className="exam-group">{area ? "Práctica adicional · " : ""}{g === "comunes" ? GROUP_LABEL[profile].comunes : GROUP_LABEL[profile].propio}</h3>
        {flat.length > 0 && <div className="exam-grid">{flat.map(tile)}</div>}
        <AreaFolders kind="componente" areas={items} renderCarpeta={tile} /></Fragment>; })}
      {!area && !cargo && shown.some(c => c.group === "areas") && <><h3 className="exam-group">{areaGroupLabel(profile)}</h3><p className="areas-included"><strong>Áreas incluidas:</strong> {shown.filter(c => c.group === "areas").map(c => c.title).join(", ")}. Si tu área no aparece, todavía no está incluida en esta preparación.</p>
      <AreaFolders areas={shown.filter(c => c.group === "areas")} renderCarpeta={tile} /></>}
      </>}
      {profile === "rector" && <CargoSwitch cargo={cargo} />}
      <EducatiaCard />
      <h3 className="exam-group">Prueba completa</h3>
      <div className="exam-grid">
        <button type="button" className={`exam-tile tone-timed${unlocked ? "" : " is-locked"}`} onClick={() => go({ kind: "timed" })}><Clock3 aria-hidden="true" /><strong>Simulacro con tiempo</strong><small>{cargo ? "40 preguntas de director rural" : profile !== "rector" && comps.some(c => c.group === "areas" && c.count >= 400) ? "40 preguntas de tu área: 20 generales y 20 específicas" : "40 preguntas cronometradas, estilo examen"}</small>{!unlocked && <Lock className="exam-lock" aria-label="Requiere la preparación completa" />}</button>
      </div>
    </>}

    {view.kind !== "board" && <button type="button" className="exam-back" onClick={() => go(view.kind === "quiz" ? { kind: "component", c: view.c } : { kind: "board" })}><ArrowLeft aria-hidden="true" /> {view.kind === "quiz" ? `Volver a ${view.c.title}` : "Volver a los componentes"}</button>}

    {view.kind === "component" && <section aria-labelledby="comp-title">
      <h2 id="comp-title" className="exam-comp-title">{view.c.title}</h2>
      <p className="exam-comp-what">{view.c.what} {view.c.count} preguntas, de menor a mayor dificultad.</p>
      <p className="sim-note">{CASOS_SIMULADOS}</p>
      {!unlocked ? <><FolderPanel folder={view.c} pool={[...(area ? publicBank.areaFree[profile]?.[area.id] ?? [] : []), ...publicBank.trial[cargo ?? profile]!.basic]} />{payBox}</> : <ol className="exam-blocks">{view.c.blocks.map(b => { const k = keyOf(b); const left = MAX_PAID_ATTEMPTS - used(b); const done = !unlimited && left <= 0; return <li key={b.id}>
        <div><strong>{b.label}</strong><small>Preguntas {b.from} a {b.to}{best[k] !== undefined && <> · mejor resultado {best[k]}/{b.count}</>}{!unlimited && <> · intentos {used(b)} de {MAX_PAID_ATTEMPTS}</>}</small></div>
        {done ? <span className="game-lock"><Lock aria-hidden="true" /> Sin intentos</span> : <Button variant="navy" disabled={loadingBlock !== ""} onClick={() => void startBlock(view.c, b)}>{loadingBlock === b.id ? "Abriendo…" : best[k] !== undefined ? "Repetir" : "Empezar"}</Button>}
      </li>; })}</ol>}
    </section>}

    {view.kind === "quiz" && <BlockQuiz key={`${view.b.id}-${view.review ? "r" : "n"}`} title={`${view.c.title} · ${view.b.label}`} questions={view.review ?? view.questions} review={!!view.review}
      onFinish={right => { if (!view.review) saveBest(keyOf(view.b), right); }}
      onReview={wrong => go({ kind: "quiz", c: view.c, b: view.b, questions: view.questions, review: wrong })}
      onRepeat={!unlimited && used(view.b) >= MAX_PAID_ATTEMPTS ? undefined : () => void startBlock(view.c, view.b)}
      onNext={(() => { const bl = view.c.blocks; const i = bl.findIndex(x => x.id === view.b.id); const n = bl[i + 1]; return n ? () => void startBlock(view.c, n) : undefined; })()}
      onExit={() => go({ kind: "component", c: view.c })} />}

    {view.kind === "timed" && (unlocked ? timed : payBox)}
  </div>;
}

/** Presentación de la preparación con datos reales del perfil (sin cifras de ventas ni testimonios). */
function ExamPromo({ name, profile, comps }: { name: string; profile: SimulationProfile; comps: OutlineComponent[] }) {
  // Se cuentan las preguntas de las carpetas (sin las 10 gratis de cada área).
  const total = comps.reduce((n, c) => n + (carpetasOf(c)?.reduce((m, x) => m + x.count, 0) ?? c.count), 0);
  const folders = comps.length === 1 ? carpetasOf(comps[0]!)?.length ?? 1 : comps.length;
  return <section className="exam-promo" aria-label="Qué incluye la preparación">
    <div className="exam-promo-copy">
      <p className="exam-promo-kicker"><Sparkles aria-hidden="true" /> {name}</p>
      <h2>Entrena con casos como los de la prueba y llega seguro al examen</h2>
      <p>Preguntas originales con contexto, organizadas por componentes de la prueba. Después de cada respuesta ves la explicación y la norma que la sustenta.</p>
      <ul className="exam-promo-list">
        <li><CheckCircle2 aria-hidden="true" /> {profile === "ascenso-reubicacion" ? "Los cuatro criterios de la prueba pedagógica" : "Componentes comunes y del cargo"}</li>
        <li><CheckCircle2 aria-hidden="true" /> Bloques de práctica de menor a mayor dificultad</li>
        <li><CheckCircle2 aria-hidden="true" /> Temas por reforzar al terminar cada bloque</li>
      </ul>
    </div>
    <dl className="exam-promo-stats">
      <div><dt>Preguntas de práctica</dt><dd>{total}</dd></div>
      <div><dt>{comps.length === 1 ? "Carpetas" : "Componentes"}</dt><dd>{folders}</dd></div>
      <div><dt>Simulacro con tiempo</dt><dd>40</dd></div>
      <div><dt>Explicación y norma</dt><dd>100 %</dd></div>
    </dl>
    <ol className="exam-steps" aria-label="Cómo funciona">
      <li><ListChecks aria-hidden="true" /><span><strong>1. Elige un componente</strong> Empieza por el que más te cuesta.</span></li>
      <li><PenLine aria-hidden="true" /><span><strong>2. Practica por bloques</strong> Responde y aprende de cada explicación.</span></li>
      <li><BarChart3 aria-hidden="true" /><span><strong>3. Mide tu avance</strong> Guarda tu mejor resultado y repite.</span></li>
    </ol>
  </section>;
}

/** Rector y Director rural son perfiles separados, pero la misma compra abre los dos: este enlace lleva al otro. */
function CargoSwitch({ cargo }: { cargo?: string | undefined }) {
  return <aside className="cargo-switch"><School aria-hidden="true" /><p><strong>{cargo ? "¿También te interesa el cargo de rector?" : "¿Te presentas a director rural?"}</strong><span>Tiene su propia página, con sus carpetas. La misma compra abre las dos.</span></p>
    <Link to={cargo ? "/simulacros/rector" : "/simulacros/director-rural"} className="h2-btn">{cargo ? "Ir a Rector" : "Ir a Director rural"}</Link></aside>;
}

/** EducatIA dentro de la página: el botón flotante se oculta en los simulacros para no tapar las opciones. */
function EducatiaCard() {
  return <aside className="exam-educatia" aria-label="EducatIA, asistente de EDUCALEX">
    <img src={robotMini} width={64} height={64} alt="" aria-hidden="true" />
    <div><strong>¿Una duda sobre una norma o una respuesta?</strong><span>Pregúntale a EducatIA, el asistente con voz de EDUCALEX. Te explica con ejemplos y te dice dónde está la norma.</span></div>
    <Link to="/docente-ia" className="exam-educatia-btn"><MessageCircleQuestion aria-hidden="true" /> Pregúntale a EducatIA</Link>
  </aside>;
}

function Tile({ c, locked, onOpen }: { c: OutlineComponent; locked: boolean; onOpen: () => void }) {
  const Icon = ICONS[c.id] ?? BookOpen;
  const n = c.blocks.length;
  return <button type="button" id={`prueba-${c.id}`} className={`exam-tile tone-${c.group}${locked ? " is-locked" : ""}`} onClick={onOpen}>
    <Icon aria-hidden="true" /><strong>{c.title}</strong><small>{c.count} preguntas · {n} {n === 1 ? "bloque" : "bloques"}</small>
    {c.what && <span className="exam-tile-what">{c.what}</span>}
    {locked && <Lock className="exam-lock" aria-label="Requiere la preparación completa" />}
  </button>;
}

type Ans = { q: PracticeQuestion; chosen: number; ok: boolean };
export function BlockQuiz({ title, questions, review, halves, onFinish, onReview, onRepeat, onNext, onExit }: { halves?: boolean; title: string; questions: PracticeQuestion[]; review: boolean; onFinish: (right: number) => void; onReview: (wrong: PracticeQuestion[]) => void; onRepeat?: (() => void) | undefined; onNext?: (() => void) | undefined; onExit: () => void }) {
  const [i, setI] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Ans[]>([]);
  const [done, setDone] = useState(false);
  // Prueba gratis de 10 en dos partes de 5, con pausa en la mitad.
  const parts = !!halves && !review && questions.length === TRIAL_PART * 2;
  const [half, setHalf] = useState(false);
  // Al elegir una opción, la explicación se trae a la vista (en celular quedaba debajo, fuera de la pantalla).
  const feedbackRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (chosen !== null) feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [chosen]);
  const q = questions[i]!;
  function pick(o: number) { if (chosen !== null) return; setChosen(o); setAnswers(a => [...a, { q, chosen: o, ok: o === q.correct }]); }
  function next() { if (i + 1 < questions.length) { setI(i + 1); setChosen(null); if (parts && i + 1 === TRIAL_PART) setHalf(true); return; } setDone(true); onFinish(answers.filter(a => a.ok).length); }
  if (done) {
    const right = answers.filter(a => a.ok).length;
    const wrong = answers.filter(a => !a.ok).map(a => a.q);
    const map = errorMap(questions, wrong.map(w => w.id));
    return <section className="game game-summary" aria-labelledby="bq-res">
      <div className={`game-result is-trial ${right / answers.length >= 0.7 ? "ok" : "bad"}`}>{right / answers.length >= 0.7 ? <CheckCircle2 aria-hidden="true" /> : <RotateCcw aria-hidden="true" />}<h2 id="bq-res" tabIndex={-1} ref={el => el?.focus()}>{review ? "Repaso terminado" : `Tu resultado: ${right} de ${answers.length}`}</h2><p>{title}</p></div>
      {map.length > 0 && <div className="trial-topics"><h3>Temas que debes reforzar</h3><div className="trial-topic-list">{map.map(g => <Link key={g.competency} to={g.items[0]!.course} className="trial-topic">{g.competency} <span>({g.items.length})</span></Link>)}</div></div>}
      <div className="practice-actions">
        {wrong.length > 0 && <Button variant="navy" onClick={() => onReview(wrong)}><RotateCcw /> Repasar mis {wrong.length} errores</Button>}
        {onRepeat && !review && <Button variant="outline" onClick={onRepeat}>Repetir el bloque</Button>}
        {onNext && <Button variant="navy" onClick={onNext}>Siguiente bloque</Button>}
        <Button variant="ghost" onClick={onExit}>Volver a los bloques</Button>
      </div>
    </section>;
  }
  if (half) return <section className="game trial-half" aria-labelledby="bq-half">
    <p className="course-kicker">Parte 1 de 2 · terminada</p>
    <h2 id="bq-half" tabIndex={-1} ref={el => el?.focus()}>Llevas {answers.filter(a => a.ok).length} de {TRIAL_PART} correctas</h2>
    <Button variant="navy" onClick={() => setHalf(false)}>Seguir con las otras 5</Button>
    <p className="trial-half-note">También son gratis. Al final ves tu resultado completo y los temas por reforzar.</p>
  </section>;
  const doc = getLibraryDoc(q.documentId);
  const isRight = chosen !== null && chosen === q.correct;
  return <section className="game" aria-labelledby="bq-q">
    <div className="game-hud"><span><strong>{review ? "Repaso de errores" : title}</strong></span><span>{parts ? `Parte ${i < TRIAL_PART ? 1 : 2} de 2 · Pregunta ${(i % TRIAL_PART) + 1} de ${TRIAL_PART}` : `Pregunta ${i + 1} de ${questions.length}`}</span></div>
    <div className="game-progress" role="progressbar" aria-label="Avance del bloque" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={answers.length}><span style={{ width: `${(answers.length / questions.length) * 100}%` }} /></div>
    <span className="course-kicker">{q.competency}</span>
    {q.title && <p className="game-case-title">{q.title}</p>}
    {q.context && <p className="question-context"><strong>Situación:</strong> {q.context}</p>}
    {q.figure && <QuestionFigureView f={q.figure} />}
    <h2 id="bq-q" className="game-prompt">{q.prompt}</h2>
    <div className="game-options">{q.options.map((t, k) => { const st = chosen === null ? "" : k === q.correct ? "is-correct" : k === chosen ? "is-wrong" : "is-dim"; return <button key={k} type="button" className={`game-option ${st}`} onClick={() => pick(k)} disabled={chosen !== null}><span className="game-letter" aria-hidden="true">{LETTERS[k]}</span><span>{t}</span>{chosen !== null && k === q.correct && <CheckCircle2 aria-label="Respuesta correcta" />}{chosen !== null && k === chosen && k !== q.correct && <XCircle aria-label="Tu respuesta, incorrecta" />}</button>; })}</div>
    {chosen !== null && <div ref={feedbackRef} role="status" className={`game-feedback ${isRight ? "ok" : "bad"}`}>
      <h3>{isRight ? <><CheckCircle2 aria-hidden="true" /> ¡Correcto!</> : <><XCircle aria-hidden="true" /> No es correcta</>}</h3>
      {!isRight && <p><strong>La respuesta correcta es {LETTERS[q.correct]}:</strong> {q.options[q.correct]}</p>}
      <p><strong>Por qué:</strong> {q.explanation}</p>
      <p className="game-reference"><BookOpen aria-hidden="true" /> <span><strong>Fundamento:</strong> {q.reference}</span></p>
      <p className="game-links">{doc && <Link to={doc.shelf}>Ver la norma</Link>}{!q.course.startsWith("/concursos/") && <Link to={q.course}>Estudiar el tema</Link>}</p>
      <Button variant="navy" onClick={next}>{i + 1 < questions.length ? "Siguiente pregunta" : "Ver resultados"}</Button>
    </div>}
  </section>;
}
