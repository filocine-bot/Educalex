import { ArrowRight, BookOpen, Clock3, HeartHandshake, Lock, School, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PracticeGame } from "@/components/practice-game";
import { ProfileTopPay } from "@/components/prep-configurator";
import { ProfilePayButton } from "@/components/direct-pay";
import { priceOf } from "@/components/commercial-pay";
import { useMyPremium } from "@/components/premium-purchase";
import { areaOutlineOf, carpetasOf, type CarpetaComponent } from "@/lib/public-bank-data";

/**
 * Perfil de Director rural (pedido por Enadis, 29 dic 2026): página y prueba gratis propias.
 * La preparación completa es la MISMA compra de rector («completo-rector»): mismo producto, precio y regreso.
 */
export const DR_NOTE = "Incluye las 400 preguntas de director rural y también la preparación de rector. Pago único; el acceso llega a tu correo.";
export const drGroupOf = (c: CarpetaComponent) => /^Psicotécnica/.test(c.title) ? 3 : /^Gestión/.test(c.title) ? 2 : /^(Lectura|Razonamiento)/.test(c.title) ? 0 : 1;
export const DR_GROUPS = [
  { label: "Componentes generales", icon: BookOpen },
  { label: "Competencias blandas", icon: Users },
  { label: "Conocimientos del cargo", icon: School },
  { label: "Prueba psicotécnica", icon: HeartHandshake },
];

export function DirectorRuralHome() {
  const { level } = useMyPremium();
  const owned = level("rector") >= 3;
  const dr = areaOutlineOf("rector").find(c => c.id === "director-rural");
  const carpetas = dr ? carpetasOf(dr) ?? [] : [];
  return <>
    <section className="trial-game" aria-label="Prueba gratis"><PracticeGame profile="rector" bank="director-rural" trialOnly /></section>
    <ProfileTopPay profile="rector" name="Director rural" note={DR_NOTE} />
    <section className="comp-locks" aria-labelledby="dr-locks-title">
      <h2 id="dr-locks-title">{owned ? "Tu preparación completa de director rural" : "Pasa al siguiente nivel: competencias que se evaluarán"}</h2>
      <p>{carpetas.reduce((n, c) => n + c.count, 0)} preguntas de director rural, organizadas en {carpetas.length} carpetas. {owned ? "Toca una para abrir tu simulacro." : "Se habilitan cuando pagas."}</p>
      {DR_GROUPS.map((g, i) => <div key={g.label}>
        <h3 className="exam-group">{g.label}</h3>
        <div className="exam-grid">{carpetas.filter(c => drGroupOf(c) === i).map(c => <Tile key={c.id} owned={owned} icon={g.icon} title={c.title.replace(/^Psicotécnica · /, "")} sub={`${c.count} preguntas · ${c.blocks.length} bloques`} />)}</div>
      </div>)}
      <h3 className="exam-group">Prueba completa</h3>
      <div className="exam-grid"><Tile owned={owned} icon={Clock3} title="Simulacro con tiempo" sub="40 preguntas cronometradas de director rural" /></div>
      {owned
        ? <Link to="/simulacros/director-rural" className="h2-btn h2-btn-gold comp-locks-go">Ir a mi simulacro <ArrowRight aria-hidden="true" /></Link>
        : <div className="trial-paybar comp-locks-pay"><p><strong>Preparación completa · {priceOf("rector")}</strong><span>{DR_NOTE}</span></p><ProfilePayButton profile="rector" className="h2-btn h2-btn-gold" /></div>}
    </section>
  </>;
}

function Tile({ owned, icon: Icon, title, sub }: { owned: boolean; icon: typeof BookOpen; title: string; sub: string }) {
  const inner = <><Icon aria-hidden="true" /><strong>{title}</strong><small>{sub}</small>{!owned && <Lock className="exam-lock" aria-label="Se habilita con el pago" />}</>;
  return owned ? <Link to="/simulacros/director-rural" className="exam-tile tone-areas">{inner}</Link> : <div className="exam-tile tone-areas is-locked">{inner}</div>;
}
