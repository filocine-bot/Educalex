import { useRouterState } from "@tanstack/react-router";
import { LEGAL_OWNER } from "@/lib/legal-content";
import { WhatsappIcon } from "@/components/brand-icons";

const PROFILE_NAMES: Record<string, string> = { "ingreso-docente": "ingreso docente", "ascenso-reubicacion": "ascenso y reubicación", "director-rural": "director rural", rector: "rector y director rural", coordinador: "coordinador" };

/** Mensaje general, elegido por Enadis (28 dic 2026). */
export const WHATSAPP_GENERAL = "Hola, vengo de la página de EDUCALEX. Quiero información sobre la formación y los simulacros para prepararme para el concurso docente o directivo docente.";

/** Mensaje que llega escrito según la sección desde donde escribe la persona. */
export function whatsappMessage(path: string): string {
  const profile = Object.keys(PROFILE_NAMES).find(p => path.includes(p));
  if (path.startsWith("/planes") || path.startsWith("/pago")) return "Hola, quiero información sobre los planes de Educalex.";
  if (path.startsWith("/asesoria-investigacion")) return "Hola, Dra. Enadis. Quiero información sobre la asesoría en investigación.";
  if (path.startsWith("/simulacros")) return profile ? `Hola, tengo una pregunta sobre el simulacro de ${PROFILE_NAMES[profile]} en Educalex.` : "Hola, tengo una pregunta sobre los simulacros de Educalex.";
  if (path.startsWith("/concursos")) return profile ? `Hola, quiero prepararme para el concurso de ${PROFILE_NAMES[profile]} con Educalex.` : WHATSAPP_GENERAL;
  if (path.startsWith("/mi-") || path.startsWith("/ingresar") || path.startsWith("/registro")) return WHATSAPP_GENERAL;
  return WHATSAPP_GENERAL;
}

export const whatsappHref = (path: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage(path))}`;
export const WHATSAPP_NUMBER = LEGAL_OWNER.phone.replace(/\D/g, "");

/** Enlace con el mensaje general, para los logos del inicio, el pie de página y Contacto. */
export const whatsappGeneralHref = () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GENERAL)}`;

/** Botón flotante de WhatsApp, sobre el de EducatIA. */
export function WhatsappLauncher() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path.startsWith("/admin")) return null;
  const href = whatsappHref(path);
  return <a href={href} target="_blank" rel="noopener noreferrer" className="whatsapp-launcher" aria-label="Escribir a EDUCALEX por WhatsApp (se abre en una pestaña nueva)">
    <WhatsappIcon className="whatsapp-launcher-icon" />
    <span>WhatsApp EDUCALEX</span>
  </a>;
}
