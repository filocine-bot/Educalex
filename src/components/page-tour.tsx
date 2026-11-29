import { useCallback, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Compass, X } from "lucide-react";

/** Un paso del recorrido: qué parte de la página se resalta y qué se explica. */
export type TourStep = { title: string; body: ReactNode; target: () => Element | null; before?: () => void };

/** Primer elemento visible de la lista (en el celular algunas partes del menú cambian). */
export function firstVisible(...selectors: string[]): Element | null {
  for (const s of selectors) {
    const el = document.querySelector(s);
    if (el && el.getClientRects().length > 0) return el;
  }
  return null;
}

/** Sección plegable cuyo título empieza con el texto dado; la abre para mostrarla. */
export function openFold(title: string): HTMLDetailsElement | null {
  const el = Array.from(document.querySelectorAll<HTMLDetailsElement>("details.fold")).find(d => d.querySelector("summary")?.textContent?.trim().startsWith(title)) ?? null;
  if (el) el.open = true;
  return el;
}

/**
 * Recorrido con clics sobre la página real: un botón lo abre; cada paso resalta una parte de la página,
 * la lleva a la vista y explica qué contiene. Es independiente del tutorial de 6 pasos.
 */
export function PageTour({ steps, buttonLabel, label }: { steps: TourStep[]; buttonLabel: string; label: string }) {
  const [i, setI] = useState<number | null>(null);
  const close = useCallback(() => setI(null), []);

  useEffect(() => {
    if (i === null) return;
    const step = steps[i];
    if (!step) return;
    step.before?.();
    let el: Element | null = null;
    const t = window.setTimeout(() => {
      el = step.target();
      if (!el) return;
      el.classList.add("tour-spot");
      const tall = el.getBoundingClientRect().height > window.innerHeight * 0.55;
      el.scrollIntoView({ behavior: "smooth", block: tall ? "start" : "center" });
    }, 150);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(t); el?.classList.remove("tour-spot"); window.removeEventListener("keydown", onKey); };
  }, [i, steps, close]);

  const s = i === null ? null : steps[i];
  return <>
    <button type="button" className="page-tour-btn" onClick={() => setI(0)}><Compass aria-hidden="true" /> {buttonLabel}</button>
    {s && i !== null && createPortal(<div className="page-tour-card" role="dialog" aria-modal="false" aria-label={label}>
      <div className="page-tour-head">
        <span>Paso {i + 1} de {steps.length}</span>
        <button type="button" className="page-tour-close" onClick={close} aria-label="Cerrar el recorrido"><X aria-hidden="true" /></button>
      </div>
      <h2 aria-live="polite">{s.title}</h2>
      <div className="page-tour-body">{s.body}</div>
      <div className="page-tour-nav">
        <button type="button" onClick={() => setI(i - 1)} disabled={i === 0}><ArrowLeft aria-hidden="true" /> Anterior</button>
        {i < steps.length - 1
          ? <button type="button" className="next" onClick={() => setI(i + 1)}>Siguiente <ArrowRight aria-hidden="true" /></button>
          : <button type="button" className="next" onClick={close}>Terminar</button>}
      </div>
    </div>, document.body)}
  </>;
}
