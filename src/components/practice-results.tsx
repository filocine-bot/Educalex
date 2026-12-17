import { Link } from "@tanstack/react-router";
import { RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import type { PracticeQuestion } from "@/lib/simulation-types";
import { publicBank } from "@/lib/public-bank-data";
import { getResultBank } from "@/lib/paid-questions.functions";
import { getLibraryDoc, getPage } from "@/lib/educalex-sitemap";
import { scorePractice, type PracticeResult } from "@/lib/scoring-rules";
import { usePracticeSession } from "@/components/practice-session";

/** Detalle de una entrega. Las preguntas pagadas llegan del servidor (o del simulacro recién presentado). */
export function ResultDetail({ result, onRepeat, questions, title }: { result: PracticeResult; onRepeat?: () => void; questions?: PracticeQuestion[]; title?: string }) {
  const fetchBank = useServerFn(getResultBank);
  const [loaded, setLoaded] = useState<{ title: string; questions: PracticeQuestion[] } | null>(questions?.length ? { title: title ?? publicBank.timed[result.profile]?.title ?? "", questions } : null);
  const [err, setErr] = useState("");
  useEffect(() => {
    if (loaded) return;
    fetchBank({ data: { profile: result.profile, ...(result.version ? { version: result.version } : {}) } }).then(setLoaded).catch((e: Error) => setErr(e.message || "No se pudo cargar el detalle."));
  }, [loaded, fetchBank, result.profile, result.version]);
  if (!loaded) return <section className="practice-results" aria-label="Resultado de práctica"><p role="status">{err || "Cargando el detalle de la práctica…"}</p></section>;
  return <ResultView result={result} bank={loaded} onRepeat={onRepeat} />;
}

function ResultView({ result, bank, onRepeat }: { result: PracticeResult; bank: { title: string; questions: PracticeQuestion[] }; onRepeat?: (() => void) | undefined }) {
  const { saveMessage } = usePracticeSession();
  const legacy = result.version === "practice-v1" || result.version === "practice-v2";
  const score = scorePractice(bank.questions, result.answers);
  const courses = [...new Set(bank.questions.map(q => q.course))];
  return <section className="practice-results" aria-label="Resultado de práctica">
    <div className="practice-result-heading"><div><p className="course-kicker">PRÁCTICA ORIGINAL · {bank.title.toUpperCase()}</p><h2 tabIndex={-1} data-result-heading>Resultado de la práctica</h2></div>{onRepeat && <Button variant="outline" onClick={onRepeat}><RotateCcw /> Repetir práctica</Button>}</div>
    {legacy && <p role="status" className="mod-notice">Esta práctica se respondió con la versión anterior del banco (antes del 19 de noviembre de 2026). La revisión muestra esas mismas preguntas.</p>}
    {result.timedOut && <p role="status" className="mod-notice">El tiempo terminó. Se entregaron las respuestas registradas hasta ese momento.</p>}
    <div className="practice-score"><strong>{score.correct}/{score.total}</strong><span>{score.percentage} % de aciertos</span><span>{score.incorrect} incorrectas · {score.unanswered} sin responder</span><span>Tiempo empleado: {Math.floor(result.elapsedSeconds / 60)} min {result.elapsedSeconds % 60} s</span></div>
    <p className="text-muted-foreground">Cada acierto vale un punto; errores y omisiones valen cero. No hay umbral oficial de aprobación ni equivalencia con una prueba de concurso.</p>
    {saveMessage && <p role="status">{saveMessage}</p>}<h3>Resumen por competencia</h3><ul className="practice-competencies">{Object.entries(score.competencies).map(([name, group]) => <li key={name}><span>{name}</span><strong>{group.correct}/{group.total} · {Math.round(group.correct / group.total * 100)} %</strong></li>)}</ul>
    <h3>Respuestas y retroalimentación</h3>
    <div className="practice-review">{bank.questions.map((q, i) => {
      const answer = result.answers[i];
      const hit = answer === q.correct;
      const doc = getLibraryDoc(q.documentId);
      // Cada pregunta se abre al tocarla: el resultado completo de 40 preguntas no queda como una página interminable.
      return <details key={q.id} className="practice-review-item"><summary><span className={`prv-badge ${hit ? "ok" : answer == null ? "none" : "bad"}`}>{hit ? "Correcta" : answer == null ? "Sin responder" : "Incorrecta"}</span><p className="course-kicker">PREGUNTA {i + 1} · {q.competency.toUpperCase()}</p><h4>{q.prompt}</h4></summary>
        <ol className="practice-review-options">{q.options.map((option, index) => <li key={option}><strong>{"ABCD"[index]}.</strong> {option}{answer === index && <em>Tu respuesta</em>}{q.correct === index && <em>Respuesta correcta</em>}</li>)}</ol>
        <p><strong>Explicación formativa: </strong>{q.explanation}</p><p className="text-muted-foreground"><strong>Referencia conceptual: </strong>{q.reference}</p>
        <div className="practice-links"><Link to="/biblioteca">Consultar biblioteca</Link>{doc?.fuenteConsultada && doc.fuenteUrl && <a href={doc.fuenteUrl} target="_blank" rel="noopener noreferrer">{doc.title} · fuente institucional</a>}<Link to={q.course}>{getPage(q.course)?.title}{q.course === "/formacion/guia-34-pmi" ? " · contenido disponible" : " · curso en preparación"}</Link></div>
      </details>;
    })}</div>
    <p className="text-muted-foreground">Las referencias orientan el estudio conceptual; no son claves oficiales ni certifican vigencia. Revisa los documentos y sus modificaciones en la biblioteca.</p>
    <div className="practice-links">{courses.map(course => <Link key={course} to={course}>{getPage(course)?.title}</Link>)}<Link to="/mis-resultados">Ver mi historial (requiere cuenta)</Link><Link to="/simulacros">Otros perfiles</Link></div>
  </section>;
}

export function SessionResults() {
  const { results, clearResults } = usePracticeSession();
  return <div className="practice-results"><div className="practice-result-heading"><h2>Resultados de esta sesión</h2>{results.length > 0 && <Button variant="outline" onClick={clearResults}><Trash2 /> Borrar resultados</Button>}</div>
    {results.length === 0 ? <p>No hay entregas en esta sesión. <Link to="/simulacros" className="text-brand-blue underline">Elegir una práctica</Link></p> : results.map((result, i) => <details key={results.length - i} className="practice-session-result" open={i === 0}><summary>{publicBank.timed[result.profile]?.title} · {result.answers.filter(a => a !== null).length} respondidas · entrega {results.length - i}</summary><ResultDetail result={result} /></details>)}
  </div>;
}