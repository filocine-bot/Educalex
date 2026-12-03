import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { consentGranted, gtag, TAG_ID, tagEnabled, trackWhatsapp } from "@/lib/analytics";
import { CONSENT_EVENT, CONSENT_KEY } from "@/components/meta-pixel";

/** Dirección sin parámetros ni #fragmento: los enlaces de acceso por correo llevan claves de sesión que no deben salir del sitio. */
const safeLocation = () => window.location.origin + window.location.pathname;

/**
 * Etiqueta de Google (gtag.js) en todas las páginas, insertada en el <head>.
 * - No hace nada mientras GOOGLE_TAG_ID esté vacío.
 * - Consentimiento estricto: no carga el script ni envía nada (vistas, eventos ni conversiones) hasta que la persona pulsa «Aceptar» en el aviso de cookies.
 * - Después de aceptar, el script se carga cuando la página ya terminó de cargar, para no hacerla más lenta en el celular.
 * - Envía una vista de página por cada cambio de ruta.
 * - Mide los clics en cualquier enlace de WhatsApp del sitio (evento whatsapp_click).
 */
export function GoogleTag() {
  const path = useRouterState({ select: s => s.location.pathname });
  const lastPath = useRef<string | null>(null);
  const started = useRef(false);

  const pageView = (p: string) => {
    lastPath.current = p;
    gtag("set", { page_location: safeLocation(), page_path: p });
    gtag("event", "page_view", { page_path: p, page_location: safeLocation(), page_title: document.title });
  };

  useEffect(() => {
    if (!tagEnabled()) return;
    const start = () => {
      if (started.current || !consentGranted()) return;
      started.current = true;
      gtag("consent", "default", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
      gtag("js", new Date());
      gtag("config", TAG_ID, { send_page_view: false, page_location: safeLocation() });
      pageView(window.location.pathname);
      const load = () => {
        if (document.getElementById("google-tag-script")) return;
        const s = document.createElement("script");
        s.id = "google-tag-script"; s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(TAG_ID)}`;
        document.head.appendChild(s);
      };
      const idle = () => ("requestIdleCallback" in window ? (window as unknown as { requestIdleCallback: (f: () => void, o?: { timeout: number }) => void }).requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 1500));
      if (document.readyState === "complete") idle(); else window.addEventListener("load", idle, { once: true });
    };
    start(); // ya había aceptado en una visita anterior
    const onConsent = (e: Event) => { if ((e as CustomEvent<string>).detail === "si") start(); };
    window.addEventListener(CONSENT_EVENT, onConsent);
    // Cualquier enlace de WhatsApp del sitio (botón flotante, pie de página, contacto, portada…). Sin consentimiento no se envía nada.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href") ?? "";
      if (!/^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(href)) return;
      const where = a?.closest("footer") ? "pie" : a?.classList.contains("whatsapp-launcher") ? "boton_flotante" : a?.closest("header") ? "encabezado" : window.location.pathname;
      trackWhatsapp(where);
    };
    document.addEventListener("click", onClick, true);
    return () => { window.removeEventListener(CONSENT_EVENT, onConsent); document.removeEventListener("click", onClick, true); };
  }, []);

  useEffect(() => {
    if (!tagEnabled() || !started.current || lastPath.current === path) return;
    const t = setTimeout(() => pageView(path), 0);
    return () => clearTimeout(t);
  }, [path]);

  return null;
}
