// Infografía «Lo que compras» para rector y coordinador (Enadis, 19 dic 2026).
// Muestra, con los datos reales del banco publicado, las carpetas y el número de preguntas de cada una,
// la prueba gratis, el simulacro con tiempo, el valor y la forma de pago. No cambia el cobro:
// el botón es el mismo ProfilePayButton de siempre (mismo producto, misma referencia y misma firma).
import type { ReactNode } from "react";
import { BookOpen, Clock3, CreditCard, Gift, HeartHandshake, Landmark, Mail, School, ShieldCheck, Smartphone, Trees, Users } from "lucide-react";
import { carpetasOf, outlineOf, type OutlineComponent } from "@/lib/public-bank-data";
import { DR_GROUPS, drGroupOf } from "@/lib/director-rural-groups";
import { getProduct } from "@/lib/payments";
import { CONCURSO_NAME } from "@/lib/profile-names";
import type { SimulationProfile } from "@/lib/simulation-types";

export const INFOGRAPHIC_PROFILES: SimulationProfile[] = ["rector", "coordinador"];
const ICON: Record<string, typeof BookOpen> = { generales: BookOpen, blandas: Users, cargo: School, comportamentales: HeartHandshake, "director-rural": Trees };
const cop = (n: number) => `$ ${n.toLocaleString("es-CO")}`;

export function PurchaseInfographic({ profile, pay, compact = false, cargo }: { cargo?: "director-rural" | undefined; profile: SimulationProfile; pay?: ReactNode; compact?: boolean }) {
  const comps = outlineOf(profile).filter(c => c.group !== "areas");
  const count = (c: OutlineComponent) => carpetasOf(c)?.reduce((t, x) => t + x.count, 0) ?? c.count;
  const total = comps.reduce((t, c) => t + count(c), 0);
  const price = getProduct(`completo-${profile}`)?.priceCOP ?? 0;
  if (cargo) {
    const dr = outlineOf(profile).find(c => c.id === cargo);
    const cs = dr ? carpetasOf(dr) ?? [] : [];
    return <section className="pinfo-mini" aria-label="Qué incluye tu compra">
      <p className="pinfo-mini-total"><strong>{cs.reduce((t, x) => t + x.count, 0)}</strong> preguntas de director rural <span>· organizadas como la prueba de la CNSC</span></p>
      <ul className="pinfo-mini-list">{DR_GROUPS.map((g, i) => { const xs = cs.filter(c => drGroupOf(c) === i);
        return <li key={g.label} className={`tone-${["generales", "blandas", "cargo", "comportamentales"][i]}`}><g.icon aria-hidden="true" /><div><strong>{g.label}</strong><small>{xs.map(x => `${x.title.replace(/^Psicotécnica · /, "")} ${x.count}`).join(" · ")}</small></div><b>{xs.reduce((t, x) => t + x.count, 0)}</b></li>; })}</ul>
      <div className="pinfo-mini-extra"><p><Gift aria-hidden="true" /> Prueba gratis <b>10</b></p><p><Clock3 aria-hidden="true" /> Simulacro con tiempo <b>40</b></p></div>
      <p className="pinfo-mini-pay">Sin costo adicional, esta compra también abre la preparación de rector.</p>
      <p className="pinfo-mini-pay"><ShieldCheck aria-hidden="true" /> Wompi: <span>Nequi</span><span>PSE</span><span>Tarjetas</span> · las carpetas se abren al aprobarse</p>
    </section>;
  }
  if (compact) return <section className="pinfo-mini" aria-label="Qué incluye tu compra">
    <p className="pinfo-mini-total"><strong>{total}</strong> preguntas de práctica <span>· organizadas como la prueba de la CNSC</span></p>
    <ul className="pinfo-mini-list">
      {comps.map(c => { const Icon = ICON[c.id] ?? BookOpen; const cs = carpetasOf(c) ?? [];
        return <li key={c.id} className={`tone-${c.id}`}><Icon aria-hidden="true" /><div><strong>{c.title.replace(/^Prueba psicotécnica: .*/, "Prueba psicotécnica")}</strong><small>{cs.map(x => `${x.title} ${x.count}`).join(" · ")}</small></div><b>{count(c)}</b></li>; })}
    </ul>
    <div className="pinfo-mini-extra"><p><Gift aria-hidden="true" /> Prueba gratis <b>10</b></p><p><Clock3 aria-hidden="true" /> Simulacro con tiempo <b>40</b></p></div>
    <p className="pinfo-mini-pay"><ShieldCheck aria-hidden="true" /> Wompi: <span>Nequi</span><span>PSE</span><span>Tarjetas</span> · las carpetas se abren al aprobarse</p>
  </section>;
  return <section className={`pinfo${compact ? " is-compact" : ""}`} aria-labelledby={`pinfo-${profile}`}>
    <header className="pinfo-head">
      <p className="pinfo-kicker">Lo que compras</p>
      {compact ? <h3 id={`pinfo-${profile}`} className="sr-only">Qué incluye</h3> : <h3 id={`pinfo-${profile}`}>Preparación completa · {CONCURSO_NAME[profile]}</h3>}
      <p className="pinfo-total"><strong>{total}</strong> preguntas de práctica, organizadas como la prueba de la CNSC (Anexo Técnico 2026)</p>
    </header>
    <div className="pinfo-free"><Gift aria-hidden="true" /><div><strong>Prueba gratis · 10 preguntas</strong><span>Sin pago, para conocer la plataforma antes de comprar.</span></div><b>$ 0</b></div>
    <div className="pinfo-grid">
      {comps.map(c => { const Icon = ICON[c.id] ?? BookOpen; const cs = carpetasOf(c) ?? [];
        return <div key={c.id} className={`pinfo-card tone-${c.id}`}>
          <div className="pinfo-card-head"><Icon aria-hidden="true" /><strong>{compact ? c.title.replace(/^Prueba psicotécnica: .*/, "Prueba psicotécnica") : c.title.replace(/^Prueba psicotécnica: /, "Prueba psicotécnica · ")}</strong><b>{count(c)}</b></div>
          <ul>{cs.map(x => <li key={x.id}><span>{x.title}</span><em>{x.count}</em></li>)}</ul>
        </div>; })}
    </div>
    <div className="pinfo-timed"><Clock3 aria-hidden="true" /><div><strong>Simulacro con tiempo · 40 preguntas interactivas</strong><span>Estilo examen, cronometrado, con preguntas de todas las carpetas.</span></div></div>
    <div className="pinfo-foot">
      {!compact && <div className="pinfo-price"><span>Valor</span><strong>{cop(price)}</strong><small>COP · un solo pago · sin suscripción · tu acceso no vence</small></div>}
      <div className="pinfo-pay">
        <span>Forma de pago</span>
        <p><ShieldCheck aria-hidden="true" /> Pago seguro con Wompi (Grupo Bancolombia)</p>
        <ul className="pinfo-methods"><li><Smartphone aria-hidden="true" /> Nequi</li><li><Landmark aria-hidden="true" /> PSE</li><li><CreditCard aria-hidden="true" /> Tarjetas</li></ul>
        <p className="pinfo-steps"><Mail aria-hidden="true" /> Pagas y tus carpetas se abren. También te llega un correo.</p>
      </div>
    </div>
    {!compact && <p className="pinfo-note">Cada bloque se puede presentar 3 veces y la cuenta funciona en 3 dispositivos. Después de cada respuesta ves la explicación y la norma.</p>}
    {pay && <div className="pinfo-cta">{pay}</div>}
  </section>;
}
