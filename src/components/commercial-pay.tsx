import { Link } from "@tanstack/react-router";
import { CheckCircle2, CreditCard } from "lucide-react";
import { useDirectPay } from "@/components/direct-pay";
import type { Cargo } from "@/components/purchase-summary";
import { useMyPremium } from "@/components/premium-purchase";
import { getProduct, purchasable } from "@/lib/payments";
import type { SimulationProfile } from "@/lib/simulation-bank";

/**
 * Botón comercial «COMPRAR AHORA — $…» de la portada.
 * Solo cambia el texto y el aspecto: llama a la MISMA función de pago existente (useDirectPay().pay) con el
 * MISMO producto «completo-<perfil>» y la MISMA página de regreso que ProfilePayButton. No toca Wompi.
 */
const SIM_PATH = { "ingreso-docente": "/simulacros/ingreso-docente", "ascenso-reubicacion": "/simulacros/ascenso-reubicacion", rector: "/simulacros/rector", coordinador: "/simulacros/coordinador" } as const;
export const copPrice = (n: number) => n.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

export function BuyNowButton({ profile, className, label = "COMPRAR AHORA", showPrice = true, cargo }: { cargo?: Cargo | undefined; profile: SimulationProfile; className?: string; label?: string; showPrice?: boolean }) {
  const { level } = useMyPremium();
  const { pay, busy, error } = useDirectPay();
  const id = `completo-${profile}`;
  const product = getProduct(id);
  if (level(profile) >= 3) return <Link to={cargo ? "/simulacros/director-rural" : SIM_PATH[profile]} className={className}>Ir a mi preparación <CheckCircle2 aria-hidden="true" /></Link>;
  if (!product || !purchasable(product)) return null;
  return <>
    <button type="button" className={className} disabled={busy !== null} onClick={() => pay(id, cargo ? "/simulacros/director-rural" : SIM_PATH[profile], cargo)}>
      <CreditCard aria-hidden="true" /> {busy ? "Abriendo Wompi…" : (showPrice ? `${label} — ${copPrice(product.priceCOP!)}` : label)}
    </button>
    {error && <span role="alert" className="text-destructive">{error}</span>}
  </>;
}

/** Precio real del producto (desde la configuración existente), para mostrarlo en las tarjetas. */
export function priceOf(profile: SimulationProfile) {
  const p = getProduct(`completo-${profile}`);
  return p && purchasable(p) ? copPrice(p.priceCOP!) : null;
}

/**
 * «Comprar ahora» del encabezado. Dentro de la página de un perfil abre el pago de ESE perfil
 * (con el resumen de compra); fuera de los perfiles sigue llevando a los programas del inicio.
 */
export function HeaderBuy({ profile, cargo }: { cargo?: Cargo | undefined; profile?: SimulationProfile | undefined }) {
  const { level } = useMyPremium();
  const { pay, busy } = useDirectPay();
  const product = profile ? getProduct(`completo-${profile}`) : undefined;
  if (!profile || !product || !purchasable(product)) return <a href="/#programas" className="header-buy">Comprar<span className="hb-more">ahora</span></a>;
  if (level(profile) >= 3) return <Link to={cargo ? "/simulacros/director-rural" : SIM_PATH[profile]} className="header-buy">Mi<span className="hb-more">preparación</span></Link>;
  return <button type="button" className="header-buy" disabled={busy !== null} onClick={() => pay(`completo-${profile}`, cargo ? "/simulacros/director-rural" : SIM_PATH[profile], cargo)}>Comprar<span className="hb-more">ahora</span></button>;
}
