import { useServerFn } from "@tanstack/react-start";
import { getPaidAttempts, startPaidAttempt } from "@/lib/paid-attempts.functions";
import { MAX_PAID_ATTEMPTS, remainingAttempts, type PaidAttempts } from "@/lib/paid-attempts";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Award, BookOpen, Play, CheckCircle2, Flame, Lock, Medal, RotateCcw, Star, Trophy, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-types";
import { getLibraryDoc } from "@/lib/educalex-sitemap";
import { describeBadge, emptyProfile, errorMap, isLevelPlayable, PASS_RATIO, type TrialBankKey, pointsFor, PREMIUM_LOCKED, type GameLevel } from "@/lib/game-rules";
import { applyOutcomePublic, trialOf } from "@/lib/public-bank-data";
import { useGameProgress } from "@/lib/game-progress";
import { BuyLevelButton, useMyPremium } from "@/components/premium-purchase";
import { TrialOffer } from "@/components/trial-offer";
import { CASOS_SIMULADOS } from "@/lib/exam-labels";
import { trackMk } from "@/lib/marketing-track";
import { areaTrial } from "@/lib/area-trial";
import { CONCURSO_NAME } from "@/lib/profile-names";
import { orderTrial, TRIAL_PART } from "@/lib/trial-parts";
import { QuestionFigureView } from "@/components/question-figure";

const LETTERS = ["A", "B", "C", "D"];

type Answer = { id: string; chosen: number; correct: boolean };
type Run = { level: GameLevel; review: boolean; questions: PracticeQuestion[]; index: number; answers: Answer[]; streak: number; bestStreak: number; points: number };

// Prueba gratis sin cuenta: el avance se guarda en este navegador y se comparte entre
// /simulacros/<perfil> y /concursos/<perfil>, para no volver a la pregunta 1 al cambiar de página.
type SavedTrial = { ids: string[]; index: number; answers: { id: string; chosen: number; correct: boolean }[]; streak: number; bestStreak: number; points: number; chosen: number | null; at: number };
const trialKey = (bank: string) => `educalex-prueba-gratis-v1:${bank}`;
const TRIAL_TTL = 7 * 24 * 3600 * 1000;
function readTrial(bank: string): SavedTrial | null {
  try { const v = JSON.parse(localStorage.getItem(trialKey(bank)) ?? "null") as SavedTrial | null; return v && Array.isArray(v.ids) && Date.now() - v.at < TRIAL_TTL ? v : null; } catch { return null; }
}
function writeTrial(bank: string, v: SavedTrial | null) {
  try { if (v) localStorage.setItem(trialKey(bank), JSON.stringify(v)); else localStorage.removeItem(trialKey(bank)); } catch { /* almacenamiento no disponible */ }
}

export function PracticeGame({ profile, bank = profile, trialOnly = false, intro, area, autoStart = false }: { area?: { id: string; title: string } | undefined; autoStart?: boolean; profile: SimulationProfile; bank?: TrialBankKey; trialOnly?: boolean; intro?: React.ReactNode }) {
  // Solo las preguntas gratis (nivel Básico) llegan al navegador; los niveles pagados se muestran sin preguntas.
  const allLevels = useMemo<GameLevel[]>(() => { const t = trialOf(bank); return t.levels.map(l => ({ number: l.number, name: l.name, premium: l.premium, questions: l.number === 1 ? (trialOnly ? (area && areaTrial(profile, area.id)) || orderTrial(bank, t.basic) : t.basic) : [] })); }, [bank, trialOnly, profile, area?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const saveKey = area ? `${bank}:${area.id}` : bank; // cada área guarda su propio avance
  const levels = trialOnly ? allLevels.filter(l => l.number === 1) : allLevels;
  const { progress, save, ready, signedIn } = useGameProgress();
  const premium = useMyPremium();
  const myLevel = premium.level(profile);
  const lockedAt = (n: number) => PREMIUM_LOCKED && n > myLevel;
  const mine = progress[bank] ?? emptyProfile();
  const [run, setRun] = useState<Run | null>(null);
  const [chosen, setChosen] = useState<number | null>(null);
  const [summary, setSummary] = useState<{ run: Run; newBadges: string[]; passed: boolean } | null>(null);
  const attemptsQ = usePaidAttempts(signedIn);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const restored = useRef(false);
  const [pause, setPause] = useState(false); // descanso entre las dos partes de la prueba gratis
  const inParts = (r: Run) => trialOnly && !r.review && r.questions.length === TRIAL_PART * 2;

  useEffect(() => { if (run && chosen === null) questionRef.current?.focus(); }, [run?.index, run?.level.number, run?.review]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (chosen !== null) feedbackRef.current?.focus(); }, [chosen]);
  useEffect(() => {
    if (!trialOnly || !ready || !restored.current) return;
    if (run && !run.review) writeTrial(saveKey, { ids: run.questions.map(q => q.id), index: run.index, answers: run.answers, streak: run.streak, bestStreak: run.bestStreak, points: run.points, chosen, at: Date.now() });
  }, [run, chosen]); // eslint-disable-line react-hooks/exhaustive-deps

  async function start(level: GameLevel, review = false, questions = level.questions) {
    if (trialOnly && !review) trackMk("simulacro_inicio", profile as never);
    if (level.premium && !review && PREMIUM_LOCKED && !attemptsQ.unlimited) {
      const left = remainingAttempts(attemptsQ.used, bank, level.number);
      if (left <= 0) return;
      if (!window.confirm(`Vas a iniciar el nivel ${level.name}. Cada nivel pagado se puede presentar ${MAX_PAID_ATTEMPTS} veces y este será tu intento ${MAX_PAID_ATTEMPTS - left + 1} de ${MAX_PAID_ATTEMPTS}. El intento cuenta aunque no lo termines. ¿Empezar?`)) return;
      const ok = await attemptsQ.begin(bank, level.number);
      if (!ok) return;
    }
    setSummary(null); setChosen(null); setPause(false);
    setRun({ level, review, questions, index: 0, answers: [], streak: 0, bestStreak: 0, points: 0 });
  }

  function answer(option: number) {
    if (!run || chosen !== null) return;
    const q = run.questions[run.index]!;
    const correct = option === q.correct;
    const streak = correct ? run.streak + 1 : 0;
    const pts = run.review ? 0 : pointsFor(correct, streak);
    setChosen(option);
    setRun({ ...run, answers: [...run.answers, { id: q.id, chosen: option, correct }], streak, bestStreak: Math.max(run.bestStreak, streak), points: run.points + pts });
  }

  function next() {
    if (!run) return;
    if (inParts(run) && run.index + 1 === TRIAL_PART) setPause(true);
    if (run.index + 1 < run.questions.length) { setChosen(null); setRun({ ...run, index: run.index + 1 }); return; }
    finish(run);
  }

  function finish(r: Run) {
    setChosen(null); setRun(null);
    const right = r.answers.filter(a => a.correct).length;
    const ok = right / r.answers.length >= PASS_RATIO;
    if (r.review) { setSummary({ run: r, newBadges: [], passed: ok }); return; }
    if (trialOnly) writeTrial(saveKey, null);
    const { progress: updated, newBadges } = applyOutcomePublic(bank, mine, { level: r.level.number, answers: r.answers, pointsEarned: r.points, bestStreak: r.bestStreak });
    save({ ...progress, [bank]: updated });
    setSummary({ run: r, newBadges, passed: ok });
    if (trialOnly) trackMk("simulacro_fin", profile as never);
  }

  // Desde «Prueba gratis» (enlace con ?empezar=1) se abre de inmediato el nivel Básico.
  const autoStarted = useRef(false);
  useEffect(() => {
    if (!ready || autoStarted.current || (bank !== profile && !trialOnly)) return;
    autoStarted.current = true;
    // Si quedó una prueba gratis a medias en este navegador, se retoma donde iba.
    const saved = trialOnly ? readTrial(saveKey) : null;
    const basicLvl = levels.find(l => l.number === 1);
    let resumed = false;
    if (saved && basicLvl) {
      const byId = new Map(basicLvl.questions.map(q => [q.id, q]));
      const qs = saved.ids.map(id => byId.get(id)).filter((q): q is NonNullable<typeof q> => Boolean(q));
      if (qs.length === saved.ids.length && saved.index < qs.length) {
        setRun({ level: basicLvl, review: false, questions: qs, index: saved.index, answers: saved.answers, streak: saved.streak, bestStreak: saved.bestStreak, points: saved.points });
        setChosen(saved.chosen);
        resumed = true;
      } else writeTrial(saveKey, null);
    }
    restored.current = true;
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("empezar") !== "1" && !autoStart) return;
      const basic = levels.find(l => l.number === 1);
      if (basic && !resumed) { void start(basic); setTimeout(() => document.querySelector(".game")?.scrollIntoView({ behavior: "smooth", block: "start" }), 350); }
      params.delete("empezar");
      const q = params.toString();
      window.history.replaceState(null, "", window.location.pathname + (q ? `?${q}` : ""));
    } catch { /* sin acceso a la URL */ }
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  // Mientras carga, la tarjeta de la prueba gratis ya se ve (con el botón en espera), para que nadie crea que falló.
  const firstLevel = levels.find(l => l.number === 1);
  if (!ready && trialOnly && firstLevel) return <section className="game trial-start" aria-labelledby="trial-start-title" aria-busy="true">
    <h2 id="trial-start-title">Prueba gratis{area ? ` de ${area.title}` : ""} · {firstLevel.questions.length} preguntas</h2>
    <p>En dos partes de 5. Cada respuesta trae su explicación y su norma, y al final ves los temas que debes reforzar.</p>
    <p className="sim-note">{CASOS_SIMULADOS}</p>
    <button type="button" className="h2-btn h2-btn-gold trial-start-btn" disabled><span className="load-spin load-spin-sm" aria-hidden="true" /> Preparando la prueba…</button>
    <div className="load-wait load-wait-inline" role="status" aria-live="polite"><p className="load-retry">¿Tarda demasiado? <a href="">Reintentar</a><a className="wa" href="https://wa.me/573018747379?text=Hola%2C%20la%20prueba%20de%20EDUCALEX%20no%20me%20carga." target="_blank" rel="noopener noreferrer">Ayuda por WhatsApp</a></p></div>
  </section>;
  if (!ready) return <div className="load-wait" role="status" aria-live="polite"><span className="load-spin" aria-hidden="true" /><p>Cargando tu prueba…</p><p className="load-retry">¿Tarda demasiado? <a href="">Reintentar</a><a className="wa" href="https://wa.me/573018747379?text=Hola%2C%20la%20prueba%20de%20EDUCALEX%20no%20me%20carga." target="_blank" rel="noopener noreferrer">Ayuda por WhatsApp</a></p></div>;

  // ---- Mitad de la prueba gratis: resultado parcial y continuar ----
  if (run && pause) {
    const right = run.answers.filter(a => a.correct).length;
    const map = errorMap(run.questions, run.answers.filter(a => !a.correct).map(a => a.id));
    return <section className="game trial-half" aria-labelledby="trial-half-title">
      <p className="course-kicker">Parte 1 de 2 · terminada</p>
      <h2 id="trial-half-title" tabIndex={-1} ref={el => el?.focus()}>Llevas {right} de {TRIAL_PART} correctas</h2>
      <p>{map.length ? <>Hasta ahora, conviene reforzar: <strong>{map.map(g => g.competency).join(" · ")}</strong>.</> : "¡Muy bien! No tienes errores hasta ahora."}</p>
      <button type="button" className="h2-btn h2-btn-gold trial-start-btn" onClick={() => setPause(false)}><Play aria-hidden="true" /> Seguir con las otras {TRIAL_PART}</button>
      <p className="trial-half-note">También son gratis. Al final ves tu resultado completo y los temas por reforzar.</p>
      {!signedIn && <small>Tu avance queda guardado en este navegador. <Link to="/registro" search={{ perfil: profile }}>Crea una cuenta</Link> para guardarlo en cualquier dispositivo.</small>}
    </section>;
  }

  // ---- Pregunta en juego ----
  if (run) {
    const q = run.questions[run.index]!;
    const doc = getLibraryDoc(q.documentId);
    const isRight = chosen !== null && chosen === q.correct;
    const parts = inParts(run);
    const second = run.index >= TRIAL_PART;
    const shown = parts ? { n: (run.index % TRIAL_PART) + 1, of: TRIAL_PART, done: run.answers.length - (second ? TRIAL_PART : 0) } : { n: run.index + 1, of: run.questions.length, done: run.answers.length };
    return <section className="game" aria-labelledby="game-question">
      <div className="game-hud" aria-label="Marcador">
        <span><strong>{run.review ? "Repaso de errores" : trialOnly && run.level.number === 1 ? (area ? `Prueba gratis · ${area.title}` : "Prueba gratis · nivel concurso") : `Nivel ${run.level.number} · ${run.level.name}`}</strong></span>
        <span>{parts && `Parte ${second ? 2 : 1} de 2 · `}Pregunta {shown.n} de {shown.of}</span>
        {!run.review && <span><Star aria-hidden="true" /> {run.points} puntos</span>}
        <span><Flame aria-hidden="true" /> Racha {run.streak}</span>
      </div>
      <div className="game-progress" role="progressbar" aria-label="Avance del nivel" aria-valuemin={0} aria-valuemax={shown.of} aria-valuenow={shown.done}>
        <span style={{ width: `${(shown.done / shown.of) * 100}%` }} />
      </div>
      {trialOnly && !signedIn && !run.review && <p className="trial-save-note">Tu avance se guarda en este navegador. <Link to="/registro" search={{ perfil: profile }}>Crea una cuenta</Link> para guardar tu progreso en cualquier dispositivo.</p>}
      <span className="course-kicker">{q.competency}</span>
      {q.title && <p className="game-case-title">{q.title}</p>}
      {q.context && <p className="question-context"><strong>Situación:</strong> {q.context}</p>}
      {q.figure && <QuestionFigureView f={q.figure} />}
      <h2 id="game-question" ref={questionRef} tabIndex={-1} className="game-prompt">{q.prompt}</h2>
      <div className="game-options">
        {q.options.map((text, i) => {
          const state = chosen === null ? "" : i === q.correct ? "is-correct" : i === chosen ? "is-wrong" : "is-dim";
          return <button key={i} type="button" className={`game-option ${state}`} onClick={() => answer(i)} disabled={chosen !== null} aria-pressed={chosen === i}>
            <span className="game-letter" aria-hidden="true">{LETTERS[i]}</span>
            <span>{text}</span>
            {chosen !== null && i === q.correct && <CheckCircle2 aria-label="Respuesta correcta" />}
            {chosen !== null && i === chosen && i !== q.correct && <XCircle aria-label="Tu respuesta, incorrecta" />}
          </button>;
        })}
      </div>
      {chosen !== null && <div ref={feedbackRef} tabIndex={-1} role="status" className={`game-feedback ${isRight ? "ok" : "bad"}`}>
        <h3>{isRight ? <><CheckCircle2 aria-hidden="true" /> ¡Correcto!{!run.review && <> +{pointsFor(true, run.streak)} puntos</>}</> : <><XCircle aria-hidden="true" /> No es correcta</>}</h3>
        {!isRight && <p><strong>Elegiste {LETTERS[chosen]}:</strong> {q.options[chosen]}<br /><strong>La respuesta correcta es {LETTERS[q.correct]}:</strong> {q.options[q.correct]}</p>}
        <p><strong>Por qué:</strong> {q.explanation}</p>
        <p className="game-reference"><BookOpen aria-hidden="true" /> <span><strong>Fundamento:</strong> {q.reference}</span></p>
        <p className="game-links">
          {doc && <Link to={doc.shelf}>Ver la norma en la biblioteca</Link>}
          <Link to={q.course}>Estudiar el tema</Link>
        </p>
        <Button variant="navy" onClick={next}>{run.index + 1 === run.questions.length ? "Ver resultados" : parts && run.index + 1 === TRIAL_PART ? "Ver cómo voy" : "Siguiente pregunta"}</Button>
      </div>}
    </section>;
  }

  // ---- Resumen del nivel ----
  if (summary) {
    const r = summary.run;
    const right = r.answers.filter(a => a.correct).length;
    const wrongIds = r.answers.filter(a => !a.correct).map(a => a.id);
    const map = errorMap(r.questions, wrongIds);
    const nextLevel = levels.find(l => l.number === r.level.number + 1);
    const nextPlayable = nextLevel ? isLevelPlayable(nextLevel, (progress[bank] ?? mine), lockedAt(nextLevel.number)) : null;
    return <section className="game game-summary" aria-labelledby="game-summary-title">
      <div className={`game-result ${summary.passed ? "ok" : "bad"} ${trialOnly ? "is-trial" : ""}`}>
        {summary.passed ? <Trophy aria-hidden="true" /> : <RotateCcw aria-hidden="true" />}
        <h2 id="game-summary-title" tabIndex={-1} ref={el => el?.focus()}>
          {r.review ? "Repaso terminado" : trialOnly ? `Tu resultado: ${right} de ${r.answers.length}` : summary.passed ? `¡Superaste el nivel ${r.level.name}!` : `Casi: necesitas ${Math.round(PASS_RATIO * 100)} % para pasar`}
        </h2>
        <p>{right} de {r.answers.length} correctas{!r.review && <> · {r.points} puntos · mejor racha {r.bestStreak}</>}</p>
      </div>
      {summary.newBadges.length > 0 && <div className="game-badges-new" role="status">
        <h3><Medal aria-hidden="true" /> Nuevas insignias</h3>
        <ul>{summary.newBadges.map(id => { const b = describeBadge(id); return <li key={id}><Award aria-hidden="true" /> <strong>{b.title}</strong> <small>{b.description}</small></li>; })}</ul>
      </div>}
      {trialOnly && map.length > 0 && <div className="trial-topics"><h3>Temas que debes reforzar</h3><div className="trial-topic-list">{map.map(g => <Link key={g.competency} to={g.items[0]!.course} className="trial-topic">{g.competency} <span>({g.items.length})</span></Link>)}</div></div>}
      {!trialOnly && map.length > 0 && <div className="game-errors">
        <h3>Mapa de errores</h3>
        <p className="section-description">Estos son los temas donde fallaste. Repásalos antes de volver a intentarlo.</p>
        <ul>{map.map(g => <li key={g.competency}><strong>{g.competency}</strong> ({g.items.length})<ul>{g.items.map(q => <li key={q.id}>{q.reference}</li>)}</ul></li>)}</ul>
      </div>}
      <div className="practice-actions">
        {wrongIds.length > 0 && <Button variant="navy" onClick={() => void start(r.level, true, r.questions.filter(q => wrongIds.includes(q.id)))}><RotateCcw /> Repasar mis {wrongIds.length} errores</Button>}
        {!r.review && (!r.level.premium || attemptsQ.unlimited || remainingAttempts(attemptsQ.used, bank, r.level.number) > 0) && <Button variant="outline" onClick={() => start(r.level)}>Repetir el nivel{r.level.premium && !attemptsQ.unlimited ? ` (te quedan ${remainingAttempts(attemptsQ.used, bank, r.level.number)})` : ""}</Button>}
        {!trialOnly && nextLevel && nextPlayable?.playable && !r.review && summary.passed && <Button variant="navy" onClick={() => void start(nextLevel)}>Ir al nivel {nextLevel.name}</Button>}
        {!trialOnly && <Button variant="ghost" onClick={() => setSummary(null)}>Volver a los niveles</Button>}
      </div>
      {trialOnly && !r.review && myLevel < 3 && <TrialOffer profile={profile} right={right} total={r.answers.length} weak={map.map(g => g.competency)} payCargo={bank === "director-rural" ? "director-rural" : undefined} cargo={bank === "director-rural" ? "Director rural" : area ? `${CONCURSO_NAME[profile]} · ${area.title}` : undefined} strong={[...new Set(r.questions.filter(q => !wrongIds.includes(q.id)).map(q => (q as { competency?: string }).competency).filter((c): c is string => !!c && !map.some(g => g.competency === c)))]} />}
    </section>;
  }

  // ---- Prueba gratis: un solo botón que inicia el test ----
  const basicLevel = levels.find(l => l.number === 1);
  if (trialOnly && basicLevel) return <section className="game trial-start" aria-labelledby="trial-start-title">
    <h2 id="trial-start-title">Prueba gratis{area ? ` de ${area.title}` : ""} · {basicLevel.questions.length} preguntas</h2>
    <p>En dos partes de 5. Cada respuesta trae su explicación y su norma, y al final ves los temas que debes reforzar.</p>
    <p className="sim-note">{CASOS_SIMULADOS}</p>
    <button type="button" className="h2-btn h2-btn-gold trial-start-btn" onClick={() => void start(basicLevel)}><Play aria-hidden="true" /> Iniciar prueba gratis</button>
    {!signedIn && <small><Link to="/registro" search={{ perfil: profile }}>Crea una cuenta</Link> si quieres guardar tu progreso.</small>}
  </section>;

  // ---- Mapa de niveles ----
  return <>{intro}<section className="game game-map" aria-labelledby="game-levels-title">
    <div className="game-intro">
      <div className="game-intro-row"><h2 id="game-levels-title">Elige tu nivel</h2><p className="game-stats"><span><Star aria-hidden="true" /> {mine.points} puntos</span><span><Flame aria-hidden="true" /> Mejor racha {mine.bestStreak}</span><span><Medal aria-hidden="true" /> {mine.badges.length} insignias</span></p></div>
      <p className="game-hint">{trialOnly ? "Explicación y norma después de cada respuesta. Al final verás tu resultado y tu mapa de errores." : `Explicación inmediata en cada respuesta. Supera un nivel con ${Math.round(PASS_RATIO * 100)} % para desbloquear el siguiente.`}{!signedIn && <> <Link to="/registro" search={{ perfil: profile }}>Crea una cuenta</Link> para guardar tu progreso.</>}</p>
      {PREMIUM_LOCKED && myLevel > 1 && <p className="game-launch">{myLevel >= 3 ? "Tienes el simulacro completo de este perfil." : "Tienes parte del simulacro de este perfil; con el acceso completo se abren las demás preguntas."} ¡Gracias por apoyar EDUCALEX!</p>}
      {attemptsQ.error && <p role="alert" className="game-launch">{attemptsQ.error}</p>}
      {!PREMIUM_LOCKED && <p className="game-launch">Lanzamiento: todos los niveles están abiertos gratis por tiempo limitado.</p>}
    </div>
    <ol className="game-levels">
      {levels.map(level => {
        const status = isLevelPlayable(level, mine, lockedAt(level.number));
        const best = mine.best[level.number];
        const done = mine.badges.includes(`nivel:${level.number}`);
        return <li key={level.number} className={`game-level ${status.playable ? "" : "is-locked"} ${done ? "is-done" : ""}`}>
          <div>
            <span className="course-kicker">Nivel {level.number}{level.premium ? " · Premium" : " · Gratis"}</span>
            <h3>{level.name}</h3>
            <p>{level.questions.length} preguntas{best !== undefined && <> · tu mejor resultado: {best} %</>}</p>
            {level.premium && status.playable && PREMIUM_LOCKED && !attemptsQ.unlimited && <p className="game-attempts">Intentos usados: {MAX_PAID_ATTEMPTS - remainingAttempts(attemptsQ.used, bank, level.number)} de {MAX_PAID_ATTEMPTS}</p>}
          </div>
          {status.playable && level.premium && PREMIUM_LOCKED && !attemptsQ.unlimited && remainingAttempts(attemptsQ.used, bank, level.number) <= 0
            ? <span className="game-lock"><Lock aria-hidden="true" /> Usaste tus {MAX_PAID_ATTEMPTS} intentos</span>
            : status.playable
            ? <Button variant={done ? "outline" : "navy"} disabled={attemptsQ.busy || (level.premium && PREMIUM_LOCKED && !attemptsQ.ready)} onClick={() => void start(level)}>{done ? "Jugar de nuevo" : best !== undefined ? "Reintentar" : "Jugar"}</Button>
            : lockedAt(level.number) && level.premium
              ? <div className="game-level-buy"><span className="game-lock"><Lock aria-hidden="true" /> Nivel premium</span><BuyLevelButton profile={profile} level={level.number} owned={premium.owned} returnPath={`/simulacros/${profile}`} /></div>
              : <span className="game-lock"><Lock aria-hidden="true" /> {status.reason === "premium" ? "Requiere plan" : `Supera el nivel ${level.number - 1}`}</span>}
        </li>;
      })}
    </ol>
    {mine.badges.includes("nivel:1") && <p className="game-certificate"><Award aria-hidden="true" /> Ya superaste el nivel Básico. <Link to="/certificado" search={{ perfil: bank === "director-rural" ? "rector" : bank }}>Descarga tu constancia de participación</Link></p>}
    {mine.badges.length > 0 && <div className="game-badges">
      <h3><Medal aria-hidden="true" /> Mis insignias</h3>
      <ul>{mine.badges.map(id => { const b = describeBadge(id); return <li key={id} title={b.description}><Award aria-hidden="true" /> {b.title}</li>; })}</ul>
    </div>}
  </section></>;
}

/** Intentos de los niveles pagados, contados en el servidor. */
function usePaidAttempts(signedIn: boolean) {
  const load = useServerFn(getPaidAttempts);
  const beginFn = useServerFn(startPaidAttempt);
  const [used, setUsed] = useState<PaidAttempts>({});
  const [unlimited, setUnlimited] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!signedIn) { setReady(true); return; }
    let alive = true;
    load().then(r => { if (alive) { setUsed(r.used); setUnlimited(r.unlimited); setReady(true); } }).catch(() => { if (alive) setReady(true); });
    return () => { alive = false; };
  }, [signedIn, load]);
  async function begin(bank: string, level: number) {
    setBusy(true); setError("");
    try { const r = await beginFn({ data: { bank: bank as never, level } }); setUsed(r.used); setUnlimited(r.unlimited); return true; }
    catch (e) { setError((e as Error).message || "No se pudo iniciar el intento."); return false; }
    finally { setBusy(false); }
  }
  return { used, unlimited, ready, busy, error, begin };
}
