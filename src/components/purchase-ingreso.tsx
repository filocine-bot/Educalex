// Resumen «Lo que compras» para Ingreso docente (Enadis, 21 dic 2026).
// Se muestra dentro del resumen de compra, antes de pagar: el organizador gráfico de las carpetas de área
// (410 preguntas cada una) y la práctica general, con los datos reales del banco publicado.
// No cambia el cobro: el botón de pago sigue siendo el del resumen.
import { BookOpen, Clock3, FolderOpen, ShieldCheck } from "lucide-react";
import { outlineOf } from "@/lib/public-bank-data";
import { StructureFolders } from "@/components/structure-folders";

export function PurchaseIngresoSummary() {
  const outline = outlineOf("ingreso-docente");
  const general = outline.filter(c => c.group !== "areas");
  const areas = outline.filter(c => c.group === "areas");
  const nGeneral = general.reduce((t, c) => t + c.count, 0);
  const perArea = areas[0]?.count ?? 0;
  return <section className="pingr" aria-label="Qué incluye tu compra">
    <ul className="pingr-kpis">
      <li><FolderOpen aria-hidden="true" /><b>{areas.length}</b><span>áreas incluidas, de {perArea} preguntas cada una</span></li>
      <li><BookOpen aria-hidden="true" /><b>{nGeneral}</b><span>preguntas de práctica general</span></li>
      <li><Clock3 aria-hidden="true" /><b>40</b><span>preguntas en el simulacro con tiempo de tu área: 20 de competencias generales y 20 de saberes específicos</span></li>
    </ul>
    <StructureFolders profile="ingreso-docente" compra />
    <div className="pingr-general"><p className="pingr-h"><BookOpen aria-hidden="true" /> Práctica general ({nGeneral})</p>
      <ul className="sor-chips">{general.map(c => <li key={c.id}>{c.title} <b>{c.count}</b></li>)}</ul></div>
    <p className="pingr-pay"><ShieldCheck aria-hidden="true" /> Cada pregunta trae situación, cuatro opciones, retroalimentación y la norma que la sustenta. Puedes cambiar de área cuando quieras.</p>
  </section>;
}
