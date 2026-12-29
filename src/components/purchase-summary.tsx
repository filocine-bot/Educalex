// Resumen de compra antes de Wompi (dic. 2026).
// Todos los botones de pago pasan por aquí: la persona ve qué compra, confirma su correo y acepta
// Términos y Política de datos. Al confirmar se ejecuta EXACTAMENTE el mismo pago de antes
// (mismo producto, misma referencia, misma firma); solo se deja escrito el correo en Wompi.
import { lazy, Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, CreditCard, FolderOpen, Lock, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAccount } from "@/components/account-session";
import { getProduct, purchasable } from "@/lib/payments";
import { CONCURSO_NAME } from "@/lib/profile-names";
import type { SimulationProfile } from "@/lib/simulation-types";
// La infografía de rector y coordinador se carga solo al abrir el resumen (no pesa en el resto del sitio).
const PurchaseInfographic = lazy(() => import("@/components/purchase-infographic").then(m => ({ default: m.PurchaseInfographic })));
const INFOGRAPHIC_PROFILES: SimulationProfile[] = ["rector", "coordinador"];
// Ingreso docente (20 dic 2026): resumen con componentes y el detalle del área elegida. Solo cambia «Qué incluye».
const PurchaseIngresoSummary = lazy(() => import("@/components/purchase-ingreso").then(m => ({ default: m.PurchaseIngresoSummary })));
// Ascenso (21 dic 2026): el mismo organizador gráfico de la estructura de la prueba. Solo cambia «Qué incluye».
const StructureFolders = lazy(() => import("@/components/structure-folders").then(m => ({ default: m.StructureFolders })));

/** cargo: Director rural tiene su propio botón y resumen; el producto que se cobra es el de siempre. */
export type Cargo = "director-rural";
type Request = { cargo?: Cargo | undefined; product: string; go: (email: string | null) => void };
let current: Request | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(l => l());
/** Abre el resumen; `go` se llama solo si la persona confirma. */
export function requestPurchase(r: Request) { current = r; emit(); }
const close = () => { current = null; emit(); };
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

const cop = (n: number) => n.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PROFILES: SimulationProfile[] = ["ingreso-docente", "ascenso-reubicacion", "rector", "coordinador"];

type Includes = { components: string[]; areas: string[] };

export function PurchaseSummaryHost() {
  const req = useSyncExternalStore(subscribe, () => current, () => null);
  const { user } = useAccount();
  const [email, setEmail] = useState("");
  const [email2, setEmail2] = useState("");
  const [accept, setAccept] = useState(false);
  const [tried, setTried] = useState(false);
  const [includes, setIncludes] = useState<Includes | null>(null);
  const product = req ? getProduct(req.product) : undefined;
  const profile = PROFILES.find(p => req?.product === `completo-${p}`) ?? null;

  useEffect(() => {
    if (!req) return;
    try { document.documentElement.classList.add("ps-open"); } catch { /* */ }
    return () => { try { document.documentElement.classList.remove("ps-open"); } catch { /* */ } };
  }, [req]);

  useEffect(() => {
    if (!req) return;
    setEmail(""); setEmail2(""); setAccept(false); setTried(false); setIncludes(null);
    if (!profile) return;
    // El detalle de lo que incluye se carga solo al abrir el resumen (no pesa en el resto de la página).
    void import("@/lib/public-bank-data").then(({ outlineOf }) => {
      const o = outlineOf(profile);
      setIncludes({ components: o.filter(c => c.group !== "areas").map(c => c.title), areas: o.filter(c => c.group === "areas").map(c => c.title) });
    }).catch(() => setIncludes({ components: [], areas: [] }));
  }, [req, profile]);

  if (!req || !product || !purchasable(product)) return null;
  const signedEmail = user?.email ?? null;
  const emailOk = signedEmail ? true : EMAIL.test(email.trim()) && email.trim().toLowerCase() === email2.trim().toLowerCase();
  const ready = emailOk && accept;
  // Avisos en vivo: el botón queda desactivado hasta que todo esté completo.
  const mismatch = !signedEmail && email2.trim() !== "" && email.trim().toLowerCase() !== email2.trim().toLowerCase();
  const badEmail = !signedEmail && (tried || email2.trim() !== "") && email.trim() !== "" && !EMAIL.test(email.trim());
  const confirm = () => {
    setTried(true);
    if (!ready) return;
    const go = req.go;
    close();
    go(signedEmail ?? email.trim());
  };
  const name = req.cargo ? "Concurso para director rural" : profile ? CONCURSO_NAME[profile] : product.title;

  return <Dialog open onOpenChange={o => { if (!o) close(); }}>
    <DialogContent className={`purchase-summary max-h-[92vh] overflow-y-auto ${profile && (INFOGRAPHIC_PROFILES.includes(profile) || profile === "ingreso-docente" || profile === "ascenso-reubicacion") ? "ps-wide sm:max-w-4xl" : "sm:max-w-lg"}`}>
      <DialogHeader>
        <DialogTitle>Resumen de tu compra</DialogTitle>
        <DialogDescription>Revisa qué incluye y confirma tu correo antes de pagar.</DialogDescription>
      </DialogHeader>
      <div className="ps-box">
        <p className="ps-name">Preparación completa · {name}</p>
        <p className="ps-price"><strong>{cop(product.priceCOP!)}</strong> COP · un solo pago · sin suscripción · tu acceso no vence</p>
      </div>
      <div className="ps-after">
        <p className="ps-h">Qué pasa después de pagar</p>
        <ol>
          <li><CreditCard aria-hidden="true" /><span><strong>Pagas en Wompi</strong> con Nequi, PSE o tarjeta.</span></li>
          <li><FolderOpen aria-hidden="true" /><span><strong>Tus carpetas se activan de inmediato,</strong> apenas Wompi aprueba el pago.</span></li>
          <li><Mail aria-hidden="true" /><span><strong>También te llega un correo</strong> para entrar otro día o desde otro equipo.</span></li>
        </ol>
        <p className="ps-muted">Con PSE o Nequi, la aprobación puede tardar unos minutos. Apenas se apruebe, tus carpetas se abren solas en este mismo equipo.</p>
      </div>
      {profile && INFOGRAPHIC_PROFILES.includes(profile) ? <Suspense fallback={<p className="ps-muted">Cargando el detalle…</p>}><PurchaseInfographic profile={profile} compact cargo={req.cargo} /></Suspense> : profile === "ingreso-docente" ? <Suspense fallback={<p className="ps-muted">Cargando el detalle…</p>}><PurchaseIngresoSummary /></Suspense> : profile === "ascenso-reubicacion" ? <Suspense fallback={<p className="ps-muted">Cargando el detalle…</p>}><StructureFolders profile={profile} compra /><p className="ps-muted">Incluye el simulacro con tiempo de 40 preguntas, con explicación y norma en cada respuesta.</p></Suspense> : <div className="ps-includes">
        <p className="ps-h">Qué incluye</p>
        {profile ? (includes ? <ul>
          {includes.components.length > 0 && <li><CheckCircle2 aria-hidden="true" /> Componentes de la prueba: {includes.components.join(", ")}</li>}
          {includes.areas.length > 0 && <li><CheckCircle2 aria-hidden="true" /> Áreas incluidas: {includes.areas.join(", ")}</li>}
          <li><CheckCircle2 aria-hidden="true" /> Práctica organizada en bloques cortos, con explicación y norma en cada respuesta</li>
          <li><CheckCircle2 aria-hidden="true" /> {includes.areas.length > 0 ? "Simulacro con tiempo de 40 preguntas de tu área: 20 de competencias generales y 20 de saberes específicos" : "Simulacro con tiempo de 40 preguntas, estilo examen"}</li>
        </ul> : <p className="ps-muted">Cargando el detalle…</p>) : <p>{product.description}</p>}
        {profile && includes && includes.areas.length > 0 && <p className="ps-area-note">Si tu área no aparece, <a href="https://wa.me/573018747379?text=Hola%2C%20quiero%20saber%20si%20mi%20%C3%A1rea%20est%C3%A1%20incluida%20en%20EDUCALEX." target="_blank" rel="noopener noreferrer">escríbenos antes de comprar</a>.</p>}
      </div>}
      <div className="ps-email">
        <p className="ps-h">Correo donde llegará tu acceso</p>
        {signedEmail ? <p>Tu acceso quedará en tu cuenta: <strong>{signedEmail}</strong></p> : <>
          <label>Correo electrónico<input type="email" inputMode="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} aria-invalid={badEmail} /></label>
          <label>Escribe de nuevo tu correo<input type="email" inputMode="email" autoComplete="off" value={email2} onChange={e => setEmail2(e.target.value)} onPaste={e => e.preventDefault()} aria-invalid={mismatch} /></label>
          <p className="ps-muted">Con este correo entras otro día o desde otro equipo. Usa el mismo en Wompi.</p>
          {mismatch ? <p role="alert" className="ps-err">Los correos no coinciden.</p> : badEmail ? <p role="alert" className="ps-err">Escribe un correo válido.</p> : null}
        </>}
      </div>
      <label className="ps-accept"><input type="checkbox" checked={accept} onChange={e => setAccept(e.target.checked)} />
        <span>Acepto los <Link to="/terminos" target="_blank" rel="noopener noreferrer">Términos y condiciones</Link> y la <Link to="/privacidad" target="_blank" rel="noopener noreferrer">Política de tratamiento de datos</Link>.</span></label>
      <p className="ps-disclaimer">EDUCALEX es una plataforma independiente; no garantiza la aprobación del concurso. <Link to="/terminos" hash="seccion-7" target="_blank" rel="noopener noreferrer">¿Puedo retractarme?</Link></p>
      <div className="ps-actions">
        <button type="button" className="h2-btn h2-btn-gold" onClick={confirm} disabled={!ready} aria-disabled={!ready}><CreditCard aria-hidden="true" /> Ir a pagar con Wompi</button>
        <button type="button" className="ps-back" onClick={close}>Volver</button>
      </div>
      {!ready && <p className="ps-muted ps-todo">{signedEmail ? "Para continuar, acepta los Términos y la Política de datos." : "Para continuar, escribe y confirma tu correo y acepta los Términos y la Política de datos."}</p>}
      <p className="ps-secure"><Lock aria-hidden="true" /> Pago seguro con Wompi (Grupo Bancolombia): Nequi, PSE y tarjetas.</p>
    </DialogContent>
  </Dialog>;
}
