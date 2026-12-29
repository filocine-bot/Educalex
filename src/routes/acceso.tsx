import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FolderOpen, XCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/educalex-content";

export const Route = createFileRoute("/acceso")({ head: () => { const h = pageHead("Abrir mis carpetas", "Acceso a tu preparación en EDUCALEX."); return { ...h, meta: [...(h.meta ?? []), { name: "robots", content: "noindex,nofollow" }] }; }, component: Acceso });

const PROFILES = ["ingreso-docente", "ascenso-reubicacion", "rector", "coordinador"];

/** Acceso enviado por EDUCALEX a quien ya pagó. Pide un toque: así la vista previa de un chat no gasta el enlace. */
function Acceso() {
  const [token, setToken] = useState<string | null>(null);
  const [profile, setProfile] = useState("");
  const [state, setState] = useState<"" | "busy" | "bad">("");
  useEffect(() => {
    const p = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const t = p.get("token_hash"); const pr = p.get("perfil") ?? "";
    if (t) { setToken(t); setProfile(PROFILES.includes(pr) ? pr : ""); window.history.replaceState(null, "", window.location.pathname); } else setState(s => s || "bad");
  }, []);
  async function enter() {
    if (!token) return;
    setState("busy");
    const { error } = await supabase.auth.verifyOtp({ token_hash: token, type: "magiclink" });
    if (error) { setState("bad"); return; }
    window.location.assign(profile ? `/simulacros/${profile}` : "/simulacros");
  }
  return <section className="section site-container pay-result"><div className={`pay-result-card ${state === "bad" ? "" : "ok"}`}>
    {state === "bad" ? <><XCircle /><h1>Este enlace ya se usó o venció</h1><p>Tu compra no se pierde. Entra con el correo de tu pago o pídenos otro enlace por WhatsApp.</p><Link to="/ingresar" className="h2-btn h2-btn-gold pay-start">Entrar con mi correo <ArrowRight aria-hidden="true" /></Link></>
      : <><FolderOpen /><h1>Tu preparación está lista</h1><p>Toca el botón para entrar a tu cuenta y abrir tus carpetas. No necesitas contraseña.</p><button type="button" className="h2-btn h2-btn-gold pay-start" disabled={!token || state === "busy"} onClick={() => void enter()}>{state === "busy" ? "Abriendo…" : "Abrir mis carpetas"} <ArrowRight aria-hidden="true" /></button></>}
  </div></section>;
}
