import { CASOS_SIMULADOS } from "@/lib/exam-labels";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Flag, Send, Timer, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
import { useServerFn } from "@tanstack/react-start";
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-types";
import { durationOptions, remainingSeconds, type PracticeResult } from "@/lib/scoring-rules";
import { publicBank, outlineOf } from "@/lib/public-bank-data";
import { getTimedExam } from "@/lib/paid-questions.functions";
import { usePracticeSession } from "@/components/practice-session";
import { practiceProvenance } from "@/lib/competition-references";
import { ALL_AREAS, AREA_KEY, saveArea } from "@/components/area-picker";
import { ResultDetail } from "@/components/practice-results";

/** Área elegida en las carpetas (ingreso y ascenso). El simulacro con tiempo toma 40 del banco de esa área. */
function useChosenArea(profile: SimulationProfile, cargo?: string) {
  // Rector y director rural se practican por separado: el cargo lo fija la página, sin selector.
  const areas = profile === "rector" ? [] : outlineOf(profile).filter(c => c.group === "areas" && c.count >= 400);
  const [area, setArea] = useState<string>(cargo ?? "");
  useEffect(() => { try { const v = localStorage.getItem(AREA_KEY); if (v && areas.some(a => a.id === v)) setArea(v); } catch { /* sin almacenamiento */ } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile]);
  const choose = (id: string) => { setArea(id); saveArea(id || ALL_AREAS); };
  return { areas, area, choose };
}

export function PracticeExam({ profile, cargo }: { profile: SimulationProfile; cargo?: "director-rural" }) {
  const { areas, area, choose: chooseArea } = useChosenArea(profile, cargo);
  // Las 40 preguntas se piden al servidor al comenzar; aquí solo hay el título y el número de preguntas.
  const meta = publicBank.timed[profile]!;
  const fetchExam = useServerFn(getTimedExam);
  const [bank, setBank] = useState<{ title: string; questions: PracticeQuestion[]; version?: string }>({ title: meta.title, questions: [] });
  const [loading, setLoading] = useState(false);
  const [loadErr, setLoadErr] = useState("");
  const { addResult } = usePracticeSession();
  const [phase, setPhase] = useState<"ready" | "active" | "done">("ready");
  const [minutes, setMinutes] = useState(15);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => bank.questions.map(() => null));
  const [marked, setMarked] = useState<number[]>([]);
  const [clock, setClock] = useState<{ started: number; deadline: number | null }>({ started: 0, deadline: null });
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState<PracticeResult | null>(null);
  const submitted = useRef(false);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const hasFocusedQuestion = useRef(false);
  const latestAnswers = useRef(answers);
  latestAnswers.current = answers;

  const complete = useCallback((timedOut: boolean) => {
    if (submitted.current) return;
    submitted.current = true;
    const finishedAt = timedOut && clock.deadline !== null ? clock.deadline : Date.now();
    const delivery: PracticeResult = { profile, answers: [...latestAnswers.current], elapsedSeconds: Math.max(0, Math.floor((finishedAt - clock.started) / 1000)), timedOut, ...(bank.version ? { version: bank.version } : {}) };
    addResult(delivery);
    setResult(delivery);
    setConfirm(false);
    setPhase("done");
  }, [addResult, clock, profile, bank.version]);

  useEffect(() => {
    if (phase !== "active" || clock.deadline === null) return;
    const tick = () => {
      const remaining = remainingSeconds(clock.deadline, Date.now());
      setSecondsLeft(remaining);
      if (remaining === 0) complete(true);
    };
    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [phase, clock.deadline, complete]);

  useEffect(() => {
    if (phase === "active") {
      questionHeading.current?.focus();
      if (hasFocusedQuestion.current) questionHeading.current?.scrollIntoView({ block: "center" });
      hasFocusedQuestion.current = true;
    }
    if (phase === "done") document.querySelector<HTMLElement>("[data-result-heading]")?.focus();
  }, [index, phase]);

  useEffect(() => {
    if (phase !== "active") return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  const start = async () => {
    let qs = bank.questions;
    if (!qs.length) {
      setLoading(true); setLoadErr("");
      try { const r = await fetchExam({ data: { profile, ...(area ? { area } : {}) } }); setBank({ title: r.title, questions: r.questions, ...(r.version ? { version: r.version } : {}) }); qs = r.questions; }
      catch (e) { setLoadErr((e as Error).message || "No se pudo abrir el simulacro. Revisa tu conexión e inténtalo de nuevo."); return; }
      finally { setLoading(false); }
    }
    const now = Date.now();
    submitted.current = false;
    hasFocusedQuestion.current = false;
    setAnswers(qs.map(() => null));
    setMarked([]);
    setIndex(0);
    setResult(null);
    setClock({ started: now, deadline: minutes === 0 ? null : now + minutes * 60_000 });
    setSecondsLeft(minutes === 0 ? null : minutes * 60);
    setPhase("active");
  };
  const answered = answers.filter(answer => answer !== null).length;
  const question = bank.questions[index];
  if (phase === "done" && result) return <ResultDetail result={result} questions={bank.questions} title={bank.title} onRepeat={() => { setPhase("ready"); setResult(null); }} />;
  if (phase === "ready") return <section className="practice-setup" aria-label="Preparar práctica">
    <p className="course-kicker">{practiceProvenance.label}</p><p className="academic-pending">{practiceProvenance.review}</p><h2>{cargo ? "Simulacro con tiempo de director rural" : meta.title}: {meta.count} situaciones pedagógicas</h2><p className="sim-note">{CASOS_SIMULADOS}</p>
    <ul className="practice-instructions"><li>Una respuesta por pregunta, con opciones A–D. Cada acierto suma un punto, sin penalización por error.</li><li>Puedes cambiar tus respuestas y marcar preguntas para revisar antes de entregar.</li><li>La calificación y las explicaciones aparecen únicamente después de entregar. Al agotarse el tiempo se entregan las respuestas registradas.</li><li>No es una prueba oficial CNSC/ICFES ni reproduce su formato, requisitos o claves.</li><li>El intento en curso se pierde al salir de esta página; si ingresas, las entregas se guardan en tu cuenta. Sin cuenta, son temporales y se pierden al recargar.</li></ul>
    {areas.length > 0 && <div className="practice-area"><label className="practice-duration">{profile === "rector" ? "Cargo" : "Tu área"}<select value={area} onChange={event => { chooseArea(event.target.value); setBank({ title: meta.title, questions: [] }); }}><option value="">{profile === "rector" ? "Rector" : "Simulacro general (sin área)"}</option>{areas.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}</select></label>
      {area ? <table className="practice-area-mix"><caption>{profile === "rector" ? "Así se reparten las 40 preguntas de director rural" : "Así se reparten las 40 preguntas de tu área"}</caption><tbody><tr><th scope="row">Competencias generales</th><td>Lectura crítica 4 · Razonamiento cuantitativo 4 · Competencias blandas 6 · Psicotécnica 6</td><td><b>20</b></td></tr><tr><th scope="row">{profile === "rector" ? "Conocimientos del cargo" : "Saberes específicos"}</th><td>{profile === "rector" ? "Las cuatro gestiones del director rural" : <>Disciplinares y pedagógicas de {areas.find(a => a.id === area)?.title}</>}{profile === "ascenso-reubicacion" ? ", con la prueba pedagógica de ascenso" : ""}</td><td><b>20</b></td></tr></tbody></table>
        : (profile === "rector" ? <p className="sim-note">Elige «Director rural» si te presentas a ese cargo: el simulacro toma 40 preguntas de su carpeta de 410.</p> : <p className="sim-note">Elige tu área para que el simulacro tome 40 preguntas de tu banco de 410: 20 de competencias generales y 20 de saberes específicos.</p>)}</div>}
    <label className="practice-duration">Tiempo de práctica<select value={minutes} onChange={event => setMinutes(Number(event.target.value))}>{durationOptions.map(duration => <option key={duration} value={duration}>{duration === 0 ? "Sin límite" : `${duration} minutos`}</option>)}</select></label>
    <Button size="lg" disabled={loading} onClick={() => void start()}><Play /> {loading ? "Abriendo el simulacro…" : "Comenzar práctica"}</Button>{loadErr && <p role="alert" className="exam-err">{loadErr}</p>}
  </section>;
  if (!question) return null;
  return <section className="practice-exam" aria-label="Simulacro en curso">
    <p className="course-kicker">{practiceProvenance.label} · Correspondencia documental pendiente</p>
    <div className="practice-toolbar"><span><strong>{answered}/{bank.questions.length}</strong> respondidas · {marked.length} por revisar</span><span role="timer" aria-label="Tiempo restante"><Timer /> {secondsLeft === null ? "Sin límite" : `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`}</span></div>
    <progress value={answered} max={bank.questions.length} aria-label="Preguntas respondidas" />
    {secondsLeft !== null && secondsLeft <= 60 && <p role="status" className="text-destructive">Queda un minuto o menos. Al terminar el tiempo se entregará la práctica automáticamente.</p>}
    <nav className="practice-question-nav" aria-label="Elegir pregunta">{bank.questions.map((q, i) => <Button key={q.id} variant={index === i ? "navy" : "outline"} aria-current={index === i ? "step" : undefined} aria-label={`Pregunta ${i + 1}${answers[i] !== null ? ", respondida" : ", sin responder"}${marked.includes(i) ? ", marcada para revisar" : ""}`} onClick={() => setIndex(i)} className="practice-question-jump"><span>{i + 1}</span>{marked.includes(i) ? <Flag aria-hidden /> : answers[i] !== null ? <span aria-hidden>●</span> : <span aria-hidden>○</span>}</Button>)}</nav>
    <div className="practice-question"><div className="practice-question-meta"><p className="course-kicker">PREGUNTA {index + 1} DE {bank.questions.length} · {question.competency.toUpperCase()}</p><Button variant={marked.includes(index) ? "secondary" : "outline"} aria-pressed={marked.includes(index)} onClick={() => setMarked(previous => previous.includes(index) ? previous.filter(i => i !== index) : [...previous, index])}><Flag /> {marked.includes(index) ? "Marcada para revisar" : "Marcar para revisar"}</Button></div>
      {question.context && <p className="question-context"><strong>Situación:</strong> {question.context}</p>}
      <h2 ref={questionHeading} tabIndex={-1} id={`question-${question.id}`}>{question.prompt}</h2>
      <fieldset className="practice-options" aria-labelledby={`question-${question.id}`}><legend className="sr-only">Selecciona una respuesta</legend>{question.options.map((option, choice) => <label key={option} className="practice-option" data-selected={answers[index] === choice}><input type="radio" name={question.id} value={choice} checked={answers[index] === choice} onChange={() => {
        if (clock.deadline !== null && Date.now() >= clock.deadline) { complete(true); return; }
        setAnswers(previous => previous.map((answer, i) => i === index ? choice : answer));
      }} /><strong>{"ABCD"[choice]}</strong><span>{option}</span></label>)}</fieldset>
    </div>
    <div className="practice-actions"><Button variant="outline" disabled={index === 0} onClick={() => setIndex(previous => previous - 1)}><ArrowLeft /> Anterior</Button><Button variant="outline" disabled={index === bank.questions.length - 1} onClick={() => setIndex(previous => previous + 1)}>Siguiente <ArrowRight /></Button><Button onClick={() => setConfirm(true)}><Send /> Entregar práctica</Button></div>
    <AlertDialog open={confirm} onOpenChange={setConfirm}><AlertDialogContent><AlertDialogTitle>¿Entregar la práctica?</AlertDialogTitle><AlertDialogDescription>Has respondido {answered} de {bank.questions.length} preguntas. Quedan {bank.questions.length - answered} sin responder y {marked.length} marcadas para revisar. Después de entregar no podrás cambiar respuestas. El cronómetro sigue corriendo mientras revisas este aviso.</AlertDialogDescription><AlertDialogFooter><AlertDialogCancel>Seguir revisando</AlertDialogCancel><AlertDialogAction onClick={() => complete(clock.deadline !== null && Date.now() >= clock.deadline)}>Confirmar entrega</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
  </section>;
}