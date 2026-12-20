// Resumen «Lo que compras» para Ingreso docente (Enadis, 20 dic 2026).
// Se muestra dentro del resumen de compra, antes de pagar: componentes comunes y pedagógicos con su número de
// preguntas, y el detalle del área que la persona elija (las 10 áreas quedan incluidas en la compra).
// Usa los datos reales del banco publicado. No cambia el cobro: el botón de pago sigue siendo el del resumen.
import { useEffect, useState } from "react";
import { BookOpen, Clock3, Gift, GraduationCap, ShieldCheck } from "lucide-react";
import { carpetasOf, outlineOf, type OutlineComponent } from "@/lib/public-bank-data";

const KEY = "educalex-area-elegida";
const count = (c: OutlineComponent) => carpetasOf(c)?.reduce((t, x) => t + x.count, 0) ?? c.count;

export function PurchaseIngresoSummary() {
  const outline = outlineOf("ingreso-docente");
  const comps = outline.filter(c => c.group !== "areas");
  const areas = outline.filter(c => c.group === "areas");
  const [sel, setSel] = useState(areas[0]?.id ?? "");
  useEffect(() => { try { const v = localStorage.getItem(KEY); if (v && areas.some(a => a.id === v)) setSel(v); } catch { /* sin almacenamiento */ } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const area = areas.find(a => a.id === sel) ?? areas[0];
  if (!area) return null;
  const pedag = comps.filter(c => c.group === "pedagogicas" || /Didáctica|Evaluación y normatividad/.test(c.title));
  const comunes = comps.filter(c => !pedag.includes(c));
  const nComunes = comunes.reduce((t, c) => t + count(c), 0);
  const nPedag = pedag.reduce((t, c) => t + count(c), 0);
  const carpetas = carpetasOf(area) ?? [];
  const nArea = area.count;
  const choose = (id: string) => { setSel(id); try { localStorage.setItem(KEY, id); } catch { /* sin almacenamiento */ } };
  return <section className="pingr" aria-label="Qué incluye tu compra">
    <p className="pingr-total"><strong>{nComunes + nPedag + nArea}</strong> preguntas de práctica con tu área <span>· {nComunes} comunes · {nPedag} pedagógicas · {nArea} de tu área</span></p>
    <div className="pingr-row">
      <div className="pingr-card tone-comunes"><p className="pingr-card-head"><BookOpen aria-hidden="true" /><strong>Componentes comunes</strong><b>{nComunes}</b></p>
        <ul>{comunes.map(c => <li key={c.id}><span>{c.title.replace(/^Prueba psicotécnica: .*/, "Prueba psicotécnica")}</span><em>{count(c)}</em></li>)}</ul></div>
      <div className="pingr-card tone-pedag"><p className="pingr-card-head"><GraduationCap aria-hidden="true" /><strong>Competencias pedagógicas</strong><b>{nPedag}</b></p>
        <ul>{pedag.map(c => <li key={c.id}><span>{c.title}</span><em>{count(c)}</em></li>)}</ul></div>
    </div>
    <div className="pingr-card tone-area">
      <label className="pingr-pick">Tu área
        <select value={area.id} onChange={e => choose(e.target.value)}>{areas.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}</select>
      </label>
      <p className="pingr-card-head"><strong>Prueba por área: {area.title}</strong><b>{nArea}</b></p>
      <ul>
        <li><span>Prueba gratis</span><em>10</em></li>
        {carpetas.map(x => <li key={x.id}><span>{x.title}</span><em>{x.count}</em></li>)}
      </ul>
      <p className="pingr-note">La compra incluye las {areas.length} áreas; puedes cambiar de área cuando quieras.</p>
    </div>
    <div className="pingr-extra"><p><Gift aria-hidden="true" /> Prueba gratis <b>10</b></p><p><Clock3 aria-hidden="true" /> Simulacro con tiempo <b>40</b></p></div>
    <p className="pingr-pay"><ShieldCheck aria-hidden="true" /> Cada pregunta trae situación, cuatro opciones, retroalimentación y la norma que la sustenta.</p>
  </section>;
}
