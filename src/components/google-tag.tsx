import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { GOOGLE_TAG_ID } from "@/lib/site-config";
import { CONSENT_EVENT, CONSENT_KEY } from "@/components/meta-pixel";

/** Identificador de la etiqueta: el de src/lib/site-config.ts (GOOGLE_TAG_ID). */
export const TAG_ID = GOOGLE_TAG_ID.trim();
export const tagEnabled = () => /^(G|AW)-[A-Z0-9]+$/i.test(TAG_ID);

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }

/** Cola de gtag: funciona aunque el script todavía no haya cargado (se procesa al llegar). */
export function gtag(...args: unknown[]) {
  if (typeof window === "undefined" || !tagEnabled()) return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) window.gtag = function () { (window.dataLayer as unknown[]).push(arguments); };
  window.gtag(...args);
}

/**
 * Etiqueta de Google (gtag.js) en todas las páginas, insertada en el <head>.
 * - No hace nada mientras GOOGLE_TAG_ID esté vacío.
 * - Modo de consentimiento: arranca en «denegado» y pasa a «concedido» solo si la persona acepta las cookies de medición.
 * - El script se carga cuando la página ya terminó de cargar, para no hacerla más lenta en el celular.
 * - Envía una vista de página por cada cambio de ruta.
 */
export function GoogleTag() {
  const path = useRouterState({ select: s => s.location.pathname });
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!tagEnabled()) return;
    let granted = false;
    try { granted = localStorage.getItem(CONSENT_KEY) === "si"; } catch { /* sin almacenamiento */ }
    const state = granted ? "granted" : "denied";
    gtag("consent", "default", { ad_storage: state, ad_user_data: state, ad_personalization: state, analytics_storage: state, wait_for_update: 500 });
    gtag("js", new Date());
    gtag("config", TAG_ID, { send_page_view: false });
    const load = () => {
      if (document.getElementById("google-tag-script")) return;
      const s = document.createElement("script");
      s.id = "google-tag-script"; s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(TAG_ID)}`;
      document.head.appendChild(s);
    };
    const idle = () => ("requestIdleCallback" in window ? (window as unknown as { requestIdleCallback: (f: () => void, o?: { timeout: number }) => void }).requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 1500));
    if (document.readyState === "complete") idle(); else window.addEventListener("load", idle, { once: true });
    const onConsent = (e: Event) => {
      const v = (e as CustomEvent<string>).detail === "si" ? "granted" : "denied";
      gtag("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    };
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  useEffect(() => {
    if (!tagEnabled() || lastPath.current === path) return;
    lastPath.current = path;
    const t = setTimeout(() => gtag("event", "page_view", { page_path: path, page_location: window.location.href, page_title: document.title }), 0);
    return () => clearTimeout(t);
  }, [path]);

  return null;
}
