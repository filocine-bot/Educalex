/** Comprobante de compra: solo el navegador que inició el pago lo recibe. No se puede adivinar ni sale en la URL. */
const enc = new TextEncoder();
const key = (use: KeyUsage) => {
  const secret = process.env["SUPABASE_SERVICE_ROLE_KEY"]?.trim();
  if (!secret) throw new Error("Falta la configuración de Supabase.");
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [use]);
};
const text = (reference: string) => enc.encode(`educalex-compra-v1:${reference}`);

export async function claimFor(reference: string): Promise<string> {
  const sig = await crypto.subtle.sign("HMAC", await key("sign"), text(reference));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}
export async function claimIsValid(reference: string, claim: string): Promise<boolean> {
  if (!/^[a-f0-9]{64}$/.test(claim)) return false;
  const bytes = new Uint8Array(claim.match(/../g)!.map(h => parseInt(h, 16)));
  return crypto.subtle.verify("HMAC", await key("verify"), bytes, text(reference));
}

export const PASS_DOMAIN = "pase.educalex.co";
const WINDOW_MS = 48 * 60 * 60 * 1000;
type Result = { status: string; product?: string; tokenHash?: string; needsLogin?: boolean };

/**
 * Entrada sin correo para quien acaba de pagar (29 dic 2026). Requiere el comprobante del navegador que pagó.
 * - Compra hecha con sesión: vuelve a abrir esa misma cuenta.
 * - Compra sin sesión y cuenta que nadie ha usado: abre esa cuenta.
 * - Compra sin sesión con un correo cuya cuenta YA se usa: no se entra a esa cuenta (cualquiera podría pagar con
 *   un correo ajeno para entrar en ella). La compra queda en esa cuenta y además este navegador recibe un pase propio.
 */
export async function openPurchase(reference: string, hasSession: boolean): Promise<Result> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { parseGuestReference } = await import("@/lib/payments");
  const { data: order, error } = await supabaseAdmin.from("payment_orders").select("user_id,product,status,created_at").eq("reference", reference).maybeSingle();
  if (error) throw new Error("No se pudo consultar la compra.");
  if (!order) return { status: "PENDING" };
  if (order.status !== "APPROVED") return { status: order.status };
  const done: Result = { status: "APPROVED", product: order.product };
  const guest = parseGuestReference(reference) !== null;
  if (!guest && hasSession) return done;
  if (Date.now() - new Date(order.created_at).getTime() > WINDOW_MS) return { ...done, needsLogin: true };
  const { data: u } = await supabaseAdmin.auth.admin.getUserById(order.user_id);
  let email = u.user?.email;
  if (guest && (!email || u.user?.last_sign_in_at)) {
    email = `${reference.toLowerCase()}@${PASS_DOMAIN}`;
    const created = await supabaseAdmin.auth.admin.createUser({ email, email_confirm: true, app_metadata: { purchase_pass: true, buyer: order.user_id }, user_metadata: { ...(u.user?.user_metadata ?? {}) } });
    let id = created.data.user?.id;
    if (!id) id = (await supabaseAdmin.auth.admin.generateLink({ type: "magiclink", email })).data.user?.id;
    if (!id) throw new Error("No se pudo preparar el acceso.");
    const { error: e } = await supabaseAdmin.from("premium_access").upsert({ user_id: id, product: order.product, reference }, { onConflict: "user_id,product", ignoreDuplicates: true });
    if (e) throw new Error("No se pudo activar el acceso.");
  }
  if (!email) return { ...done, needsLogin: true };
  const link = await supabaseAdmin.auth.admin.generateLink({ type: "magiclink", email });
  const tokenHash = link.data.properties?.hashed_token;
  return tokenHash ? { ...done, tokenHash } : { ...done, needsLogin: true };
}
