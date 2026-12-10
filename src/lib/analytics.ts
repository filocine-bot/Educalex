import { trackMk } from "@/lib/marketing-track";
import { GOOGLE_ADS_CONVERSION_LABELS, GOOGLE_TAG_ID } from "@/lib/site-config";
import { CONSENT_KEY } from "@/components/meta-pixel";

/** Identificador de la etiqueta de Google (src/lib/site-config.ts). */
export const TAG_ID = GOOGLE_TAG_ID.trim();
export const tagEnabled = () => /^(G|AW)-[A-Z0-9]+$/i.test(TAG_ID);

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }

/** ¿La persona aceptó las cookies de medición en el aviso? Sin «Aceptar», a Google no se envía nada. */
export function consentGranted(): boolean {
  try { return localStorage.getItem(CONSENT_KEY) === "si"; } catch { return false; }
}

/** Cola de gtag: funciona aunque el script todavía no haya cargado (se procesa al llegar). Solo con consentimiento. */
export function gtag(...args: unknown[]) {
  if (typeof window === "undefined" || !tagEnabled() || !consentGranted()) return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) window.gtag = function () { (window.dataLayer as unknown[]).push(arguments); };
  window.gtag(...args);
}

type Conversion = keyof typeof GOOGLE_ADS_CONVERSION_LABELS;
function adsConversion(kind: Conversion, extra: Record<string, unknown> = {}) {
  const label = GOOGLE_ADS_CONVERSION_LABELS[kind];
  if (/^AW-/i.test(TAG_ID) && label) gtag("event", "conversion", { send_to: `${TAG_ID}/${label}`, ...extra });
}

/**
 * Evento estándar del píxel de Meta. Solo si la persona aceptó las cookies y el píxel ya está cargado
 * (src/components/meta-pixel.tsx lo carga únicamente tras «Aceptar»). Se envía solo el nombre del evento:
 * nunca correo, nombre ni otro dato de la persona.
 */
function metaTrack(event: "CompleteRegistration" | "Contact" | "InitiateCheckout" | "ViewContent") {
  if (typeof window === "undefined" || !consentGranted() || typeof window.fbq !== "function") return;
  window.fbq("track", event);
}

/** Evento que se envía una sola vez por clave (en esta pestaña o, si persist, en este navegador). */
function once(key: string, persist: boolean): boolean {
  try {
    const store = persist ? localStorage : sessionStorage;
    if (store.getItem(key)) return false;
    store.setItem(key, "1");
  } catch { /* sin almacenamiento: se envía igual */ }
  return true;
}

/** a) Registro: la persona creó su cuenta gratis. */
export function trackSignUp() {
  trackMk("registro");
  if (!consentGranted() || !once("educalex-ga-registro", false)) return;
  if (tagEnabled()) { gtag("event", "sign_up", { method: "correo" }); adsConversion("registro"); }
  metaTrack("CompleteRegistration");
}

let lastWhatsapp = 0;
/** b) WhatsApp: clic en un botón o enlace de WhatsApp. «compartir» es enviar la página a otra persona: se mide, pero no cuenta como conversión. */
export function trackWhatsapp(ubicacion: string, tipo: "contacto" | "compartir" = "contacto") {
  if (!consentGranted()) return;
  const now = Date.now();
  if (now - lastWhatsapp < 1000) return; // un clic = un evento
  lastWhatsapp = now;
  if (tagEnabled()) { gtag("event", "whatsapp_click", { ubicacion, tipo }); if (tipo === "contacto") adsConversion("whatsapp"); }
  if (tipo === "contacto") metaTrack("Contact");
}

/** c) Clic en un botón de compra (antes de abrir Wompi). No es una compra: se mide como inicio de pago. */
export function trackBeginCheckout(program: string | null) {
  if (!consentGranted()) return;
  if (tagEnabled()) gtag("event", "begin_checkout", { currency: "COP", items: program ? [{ item_id: `completo-${program}` }] : [] });
  metaTrack("InitiateCheckout");
}

/** d) Consulta de un programa (página de perfil o simulacro). */
export function trackViewProgram(program: string) {
  if (!consentGranted() || !once(`educalex-ver-${program}`, false)) return;
  if (tagEnabled()) gtag("event", "view_item", { items: [{ item_id: `completo-${program}` }] });
  metaTrack("ViewContent");
}
