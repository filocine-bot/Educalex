// Protección de los derechos de EDUCALEX en las páginas de preguntas (simulacros y pruebas por perfil).
// - No deja copiar, cortar, arrastrar ni abrir el menú del clic derecho sobre el contenido
//   (los campos de texto, como el correo del pago, siguen funcionando).
// - Al imprimir o guardar como PDF solo sale un aviso de contenido protegido.
// - Con la sesión iniciada, pone una marca de agua tenue con el correo de la cuenta.
// No toca pagos, Wompi ni el acceso: es solo de presentación.
import { useEffect, useMemo } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAccount } from "./account-session";

const PROTECTED = /^\/(simulacros|concursos)(\/|$)/;

function isField(target: EventTarget | null) {
  const el = target instanceof Element ? target : null;
  return !!el?.closest("input, textarea, select, [contenteditable='true']");
}

function escapeXml(text: string) {
  return text.replace(/[<>&'"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c] as string));
}

export function ContentProtection() {
  const path = useRouterState({ select: s => s.location.pathname });
  const { user } = useAccount();
  const active = PROTECTED.test(path);

  useEffect(() => {
    if (!active) return;
    document.body.classList.add("edx-protect");
    const block = (e: Event) => { if (!isField(e.target)) e.preventDefault(); };
    const events = ["copy", "cut", "contextmenu", "dragstart", "selectstart"] as const;
    events.forEach(ev => document.addEventListener(ev, block));
    return () => {
      document.body.classList.remove("edx-protect");
      events.forEach(ev => document.removeEventListener(ev, block));
    };
  }, [active]);

  const email = user?.email ?? "";
  const mark = useMemo(() => {
    if (!email) return "";
    const label = escapeXml(`${email} · EDUCALEX`);
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='420' height='240'><text x='20' y='140' transform='rotate(-24 210 120)' font-family='Arial, sans-serif' font-size='18' fill='rgb(16,43,85)' fill-opacity='0.07'>${label}</text></svg>`;
    return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
  }, [email]);

  if (!active) return null;
  return <>
    {mark && <div className="edx-watermark" aria-hidden="true" style={{ backgroundImage: mark }} />}
    <div className="edx-print-notice" aria-hidden="true">
      <p><strong>Contenido protegido de EDUCALEX</strong></p>
      <p>Las preguntas son material original y su reproducción, impresión o distribución no está permitida. Practica en www.educalex.co</p>
    </div>
  </>;
}
