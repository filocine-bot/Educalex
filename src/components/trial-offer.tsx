import { Link } from "@tanstack/react-router";
import { CheckCircle2, Target } from "lucide-react";
import { BuyNowButton, priceOf } from "@/components/commercial-pay";
import { CONCURSO_NAME } from "@/lib/profile-names";
import type { SimulationProfile } from "@/lib/simulation-bank";

/** Oferta al terminar la prueba gratis, con los resultados reales de la persona. La compra usa el botón de pago existente. */
export function TrialOffer({ profile, right, total, strong, weak, cargo, payCargo }: { cargo?: string | undefined; payCargo?: "director-rural" | undefined; profile: SimulationProfile; right: number; total: number; strong: string[]; weak: string[] }) {
  const pct = total ? Math.round((right / total) * 100) : 0;
  return <section className="trial-offer" aria-labelledby="trial-offer-title">
    <h3 id="trial-offer-title">¡Ya diste el primer paso! Fortalece tus competencias y continúa avanzando hacia tu próxima meta profesional.</h3>
    <p className="to-score"><strong>{pct} %</strong> de aciertos · {right} de {total} preguntas</p>
    <div className="to-cols">
      <div><h4><CheckCircle2 aria-hidden="true" /> Fortalezas</h4><p>{strong.length ? strong.join(" · ") : "Aún no hay suficientes aciertos para identificar una fortaleza."}</p></div>
      <div><h4><Target aria-hidden="true" /> Por mejorar</h4><p>{weak.length ? weak.join(" · ") : "No tuviste errores en esta prueba."}</p></div>
    </div>
    <p className="to-rec"><strong>Recomendación:</strong> repasa tus errores con la explicación y la norma, y continúa con la <strong>preparación completa · {cargo ?? CONCURSO_NAME[profile]}</strong>: componentes de la prueba en bloques cortos de práctica y simulacro con tiempo de 40 preguntas.</p>
    <p className="to-price"><strong>{priceOf(profile)}</strong> COP · un solo pago · tu acceso no vence</p>
    <BuyNowButton profile={profile} cargo={payCargo} label="QUIERO MEJORAR MIS RESULTADOS" className="h2-btn h2-btn-gold cm-btn-xl to-buy" />
    <p className="to-note">Pago seguro con Wompi · Nequi · PSE · Tarjetas. Tus resultados son una práctica: no predicen tu desempeño en la prueba oficial. <Link to="/terminos">Términos</Link></p>
  </section>;
}
