import { trackMarketingEvent } from "@/lib/marketing.functions";

/**
 * Medición propia y anónima para el panel de ventas: nombre del evento, página, programa,
 * procedencia (utm o sitio de origen) y tipo de dispositivo. Sin correo, nombre, IP ni cookies.
 * La procedencia se guarda solo durante la visita (sessionStorage) para atribuir los clics.
 */
type Ev = "visita" | "programa" | "simulacro_inicio" | "simulacro_fin" | "clic_comprar" | "clic_whatsapp" | "registro";
const PROGRAMS = ["ingreso-docente", "ascenso-reubicacion", "rector", "coordinador"] as const;
type Program = typeof PROGRAMS[number];

function origin(): { source: string; medium: string | null; campaign: string | null } {
  try {
    const saved = sessionStorage.getItem("edx-origen");
    if (saved) return JSON.parse(saved);
  } catch { /* sin almacenamiento */ }
  const q = new URLSearchParams(window.location.search);
  let source = q.get("utm_source") || "";
  if (!source) {
    const ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    source = !ref || ref.includes("educalex") ? "directo" : /google\./.test(ref) ? "google" : /facebook|fb\./.test(ref) ? "facebook" : /instagram/.test(ref) ? "instagram" : /whatsapp|wa\.me/.test(ref) ? "whatsapp" : /t\.co|twitter|x\.com/.test(ref) ? "x" : /tiktok/.test(ref) ? "tiktok" : ref;
  }
  const o = { source: source.slice(0, 60), medium: q.get("utm_medium")?.slice(0, 60) ?? null, campaign: q.get("utm_campaign")?.slice(0, 80) ?? null };
  try { sessionStorage.setItem("edx-origen", JSON.stringify(o)); } catch { /* */ }
  return o;
}
const device = () => { const w = window.innerWidth; return w < 640 ? "celular" : w < 1024 ? "tableta" : "computador"; };
export const programFromPath = (path: string): Program | null => /\/director-rural/.test(path) ? "rector" : PROGRAMS.find(p => path.includes(`/${p}`)) ?? null;

export function trackMk(event: Ev, program?: Program | null) {
  if (typeof window === "undefined") return;
  try {
    const o = origin();
    void trackMarketingEvent({ data: { event, path: window.location.pathname.slice(0, 160), program: program ?? null, source: o.source, medium: o.medium, campaign: o.campaign, device: device() } }).catch(() => {});
  } catch { /* nunca bloquea */ }
}

/** Escucha clics de compra y de WhatsApp en toda la página, sin tocar los botones de pago. */
export function installMkClickListener() {
  const onClick = (e: MouseEvent) => {
    const el = (e.target as Element | null)?.closest?.("a[href],button");
    if (!el) return;
    const href = el.getAttribute("href") ?? "";
    if (/wa\.me|api\.whatsapp/.test(href) && !/text=.*Diario/.test(href)) { trackMk("clic_whatsapp", programFromPath(window.location.pathname)); return; }
    const t = (el.textContent ?? "").trim();
    if (el.tagName === "BUTTON" && /^(pagar|comprar ahora|quiero mejorar)/i.test(t)) {
      const card = el.closest("[id^='prog-']")?.id.replace("prog-", "").replace("director-rural", "rector") ?? null;
      const prog = (PROGRAMS as readonly string[]).includes(card ?? "") ? card as Program : programFromPath(window.location.pathname);
      trackMk("clic_comprar", prog);
      void import("@/lib/analytics").then(a => a.trackBeginCheckout(prog)).catch(() => {});
    }
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
