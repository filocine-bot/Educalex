import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, FolderOpen, X } from "lucide-react";
import { useAccount } from "@/components/account-session";
import { claimPurchase } from "@/lib/payments.functions";
import { getProduct } from "@/lib/payments";
import { activatePurchase, markSeen, readDone, readPending, type DonePurchase } from "@/lib/purchase-pending";

/**
 * Si la persona pagó y volvió a EDUCALEX por su cuenta (cerró Wompi, PSE o Nequi tardó, usó «Atrás»),
 * sus carpetas también se abren solas. En la página de regreso del pago lo hace esa misma página.
 */
export function PurchaseActivation() {
  const { user, loading } = useAccount();
  const claim = useServerFn(claimPurchase);
  const path = useRouterState({ select: s => s.location.pathname });
  const onReturn = path.startsWith("/pago/");
  const [done, setDone] = useState<DonePurchase | null>(null);
  useEffect(() => { const d = readDone(); if (!d) return; if (onReturn) markSeen(); else if (!d.seen && user) setDone(d); }, [onReturn, user]);
  useEffect(() => {
    if (loading || onReturn || !readPending()) return;
    let alive = true, n = 0; let t: ReturnType<typeof setTimeout> | undefined;
    const check = async () => {
      clearTimeout(t);
      if (!alive || document.visibilityState !== "visible" || !readPending()) return;
      try { const r = await activatePurchase(d => claim({ data: d }), { hasSession: !!user }); if (r?.status === "APPROVED" && alive) { window.dispatchEvent(new Event("focus")); const d = readDone(); if (d && !d.seen) setDone(d); return; } } catch { /* se intenta de nuevo */ }
      if (alive && ++n < 30) t = setTimeout(() => void check(), n < 10 ? 5000 : 15000);
    };
    const wake = () => { if (document.visibilityState === "visible") { n = 0; void check(); } };
    void check();
    document.addEventListener("visibilitychange", wake); window.addEventListener("pageshow", wake);
    return () => { alive = false; clearTimeout(t); document.removeEventListener("visibilitychange", wake); window.removeEventListener("pageshow", wake); };
  }, [loading, onReturn, user, claim]);
  if (!done || onReturn || !user) return null;
  const profile = done.product ? getProduct(done.product)?.profiles[0] : undefined;
  const to = done.returnPath.startsWith("/simulacros/") ? done.returnPath : profile ? `/simulacros/${profile}` : "/simulacros";
  const close = () => { markSeen(); setDone(null); };
  return <div className="link-help-bg"><section className="link-help" role="dialog" aria-modal="true" aria-labelledby="activada-title">
    <button type="button" className="link-help-x" aria-label="Cerrar" onClick={close}><X aria-hidden="true" /></button>
    <FolderOpen aria-hidden="true" className="link-help-ic" />
    <h2 id="activada-title">¡Pago aprobado! Tus carpetas están abiertas</h2><p>Ya entraste a tu cuenta. No necesitas esperar ningún correo.</p>
    <Link to={to} className="h2-btn h2-btn-gold" onClick={close}>Abrir mis carpetas <ArrowRight aria-hidden="true" /></Link>
  </section></div>;
}
