import { useEffect, useState, type FormEvent } from "react";
import { Mail, X } from "lucide-react";
import { supabase, supabaseConfigured } from "@/integrations/supabase/client";
import { authErrorMessage } from "@/lib/auth-feedback";
import { useAccount } from "@/components/account-session";

/** ¿La página se abrió desde un enlace del correo que ya se usó o venció? */
export function expiredLink(hash: string, search = ""): boolean {
  const h = new URLSearchParams(hash.replace(/^#/, "")), s = new URLSearchParams(search);
  return [h, s].some(p => /^(otp_expired|access_denied)$/.test(p.get("error_code") ?? p.get("error") ?? ""));
}

/**
 * Antes, un enlace vencido abría la página con todo en candado y sin explicación: quien había pagado creía que
 * sus carpetas no se activaron (29 dic 2026). Ahora se explica y se envía un enlace nuevo al mismo correo.
 */
export function AccessLinkHelp() {
  const { user } = useAccount();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"" | "busy" | "sent">("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    if (!expiredLink(window.location.hash, window.location.search)) return;
    setOpen(true);
    window.history.replaceState(null, "", window.location.pathname);
  }, []);
  if (!open || user || !supabaseConfigured) return null;
  async function send(e: FormEvent) {
    e.preventDefault(); setState("busy"); setMsg("");
    const path = window.location.pathname.startsWith("/simulacros") ? window.location.pathname : "/simulacros";
    const { error } = await supabase.auth.signInWithOtp({ email: email.trim().toLowerCase(), options: { shouldCreateUser: false, emailRedirectTo: `${window.location.origin}${path}` } });
    if (error) { setState(""); setMsg(/signups not allowed/i.test(error.message) ? "No hay una cuenta con ese correo. Escribe el mismo que usaste al pagar en Wompi." : /rate|seconds/i.test(error.message) ? "Acabamos de enviarte un enlace. Espera un minuto y vuelve a intentarlo." : authErrorMessage(error)); return; }
    setState("sent");
  }
  return <div className="link-help-bg"><section className="link-help" role="dialog" aria-modal="true" aria-labelledby="link-help-title">
    <button type="button" className="link-help-x" aria-label="Cerrar" onClick={() => setOpen(false)}><X aria-hidden="true" /></button>
    <Mail aria-hidden="true" className="link-help-ic" />
    {state === "sent" ? <><h2 id="link-help-title">Te enviamos un enlace nuevo</h2><p>Abre el correo <strong>más reciente</strong> de EDUCALEX y toca «Entrar a mi cuenta». Revisa también «No deseado» y «Promociones».</p></>
      : <><h2 id="link-help-title">Este enlace ya se usó o venció</h2><p>Por seguridad, cada enlace sirve una sola vez. <strong>Si ya pagaste, tu compra no se pierde:</strong> escribe el correo de tu pago y te enviamos otro enlace para abrir tus carpetas.</p>
        <form onSubmit={send}><label>Correo de tu pago o de tu cuenta<input type="email" required autoComplete="email" inputMode="email" value={email} onChange={e => setEmail(e.target.value)} /></label>
          <button type="submit" className="h2-btn h2-btn-gold" disabled={state === "busy"}>{state === "busy" ? "Enviando…" : "Enviarme un enlace nuevo"}</button></form>
        {msg && <p role="alert" className="link-help-msg">{msg}</p>}</>}
  </section></div>;
}
