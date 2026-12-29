import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { checkoutUrl, getProduct, guestReference, integritySignature, newReference, purchasable, WOMPI_PUBLIC_KEY, wompiApiBase } from "@/lib/payments";

const SITE = "https://www.educalex.co";

/**
 * Consulta una transacción en Wompi. Desde diciembre de 2026 Wompi solo responde esta consulta con la llave
 * PRIVADA (prv_…) en el encabezado Authorization; sin ella devuelve 404 aunque la transacción exista.
 * La llave va solo en el servidor, en la variable WOMPI_PRIVATE_KEY de Vercel.
 */
async function fetchWompiTransaction(id: string) {
  const key = process.env["WOMPI_PRIVATE_KEY"]?.trim();
  if (!key) throw new Error("Falta la llave privada de Wompi (WOMPI_PRIVATE_KEY) en Vercel.");
  // Nunca se muestra la llave en un error: solo se valida su forma (una sola llave prv_, sin espacios).
  if (!/^prv_(prod|test)_[A-Za-z0-9]{8,}$/.test(key)) throw new Error("La llave privada de Wompi en Vercel (WOMPI_PRIVATE_KEY) no tiene el formato correcto: debe ser una sola llave que empieza por prv_prod_, sin espacios.");
  try {
    return await fetch(`${wompiApiBase(WOMPI_PUBLIC_KEY)}/transactions/${encodeURIComponent(id)}`, { headers: { Accept: "application/json", Authorization: `Bearer ${key}` } });
  } catch {
    throw new Error("No se pudo consultar el pago en Wompi. Intenta de nuevo en unos minutos.");
  }
}

/** Crea una orden y devuelve la URL del checkout de Wompi. */
export const startCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ product: z.string().max(60), returnPath: z.string().regex(/^\/[a-z0-9/-]{0,80}$/).default("/simulacros") }).parse(input))
  .handler(async ({ data, context }) => {
    const product = getProduct(data.product);
    if (!product || !purchasable(product)) throw new Error("Este producto todavía no está a la venta.");
    if (product.requires) {
      const { data: own } = await context.supabase.from("premium_access").select("product").eq("user_id", context.userId).eq("product", product.requires).maybeSingle();
      if (!own) throw new Error("Este producto ya no está a la venta.");
    }
    const secret = process.env["WOMPI_INTEGRITY_SECRET"]?.trim();
    if (!secret) throw new Error("Los pagos aún no están configurados.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const amountInCents = Math.round(product.priceCOP! * 100);
    const reference = newReference();
    const { error } = await supabaseAdmin.from("payment_orders").insert({ reference, user_id: context.userId, product: product.id, amount_in_cents: amountInCents });
    if (error) throw new Error("No se pudo crear la orden de pago.");
    const { data: u } = await context.supabase.auth.getUser();
    const signature = await integritySignature(reference, amountInCents, "COP", secret);
    const { claimFor } = await import("@/lib/purchase-claim.server");
    return { reference, claim: await claimFor(reference).catch(() => ""), url: checkoutUrl({ publicKey: WOMPI_PUBLIC_KEY, reference, amountInCents, signature, redirectUrl: `${SITE}/pago/resultado?volver=${encodeURIComponent(data.returnPath)}`, email: u.user?.email ?? undefined }) };
  });

/** Al volver de Wompi: consulta la transacción en Wompi y, si está aprobada, otorga el acceso. */
export const confirmTransaction = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{5,80}$/) }).parse(input))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { grantIfApproved, mailAccountAccess } = await import("@/lib/payments.server");
    const res = await fetchWompiTransaction(data.id);
    if (!res.ok) throw new Error("No se pudo consultar el pago en Wompi.");
    const tx = ((await res.json()) as { data?: { id: string; status: string; reference: string; amount_in_cents: number; currency: string } }).data;
    if (!tx) throw new Error("Transacción no encontrada.");
    const { data: order } = await supabaseAdmin.from("payment_orders").select("user_id").eq("reference", tx.reference).maybeSingle();
    if (!order || order.user_id !== context.userId) throw new Error("Este pago no corresponde a tu cuenta.");
    const r = await grantIfApproved(tx);
    if (r.first) await mailAccountAccess(r);
    return { status: r.status, ...(r.product ? { product: r.product } : {}) };
  });

/** Accesos premium y compras de la persona. */
export const getMyPurchases = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const [access, orders] = await Promise.all([
      context.supabase.from("premium_access").select("product,granted_at").eq("user_id", context.userId),
      context.supabase.from("payment_orders").select("reference,product,amount_in_cents,status,created_at").eq("user_id", context.userId).order("created_at", { ascending: false }).limit(20),
    ]);
    return { products: (access.data ?? []).map(a => a.product), orders: orders.data ?? [] };
  });

const RETURN_PATH = z.string().regex(/^\/[a-z0-9/-]{0,80}$/).default("/simulacros");

/** Pago directo sin cuenta: abre Wompi de inmediato; el correo lo escribe la persona en Wompi. */
export const startDirectCheckout = createServerFn({ method: "POST" })
  .inputValidator(input => z.object({ product: z.string().max(60), returnPath: RETURN_PATH }).parse(input))
  .handler(async ({ data }) => {
    const product = getProduct(data.product);
    if (!product || !purchasable(product) || product.requires) throw new Error("Este producto todavía no está a la venta.");
    const secret = process.env["WOMPI_INTEGRITY_SECRET"]?.trim();
    if (!secret) throw new Error("Los pagos aún no están configurados.");
    const amountInCents = Math.round(product.priceCOP! * 100);
    const reference = guestReference(product.id);
    const signature = await integritySignature(reference, amountInCents, "COP", secret);
    const { claimFor } = await import("@/lib/purchase-claim.server");
    return { reference, claim: await claimFor(reference).catch(() => ""), url: checkoutUrl({ publicKey: WOMPI_PUBLIC_KEY, reference, amountInCents, signature, redirectUrl: `${SITE}/pago/resultado?volver=${encodeURIComponent(data.returnPath)}` }) };
  });

/**
 * Abre las carpetas apenas Wompi aprueba, sin correo: el navegador que inició el pago presenta su comprobante.
 * Si trae el ID de la transacción (al volver de Wompi) se consulta también directamente, sin esperar el aviso.
 */
export const claimPurchase = createServerFn({ method: "POST" })
  .inputValidator(input => z.object({ reference: z.string().regex(/^EDX-[A-Za-z0-9-]{8,64}$/), claim: z.string().regex(/^[a-f0-9]{64}$/), id: z.string().regex(/^[A-Za-z0-9_-]{5,80}$/).optional(), hasSession: z.boolean().default(false) }).parse(input))
  .handler(async ({ data }): Promise<{ status: string; product?: string; tokenHash?: string; needsLogin?: boolean }> => {
    const { claimIsValid, openPurchase } = await import("@/lib/purchase-claim.server");
    if (!(await claimIsValid(data.reference, data.claim))) throw new Error("Comprobante no válido.");
    let seen = "";
    if (data.id) {
      try {
        const res = await fetchWompiTransaction(data.id);
        const tx = res.ok ? ((await res.json()) as { data?: { id: string; status: string; reference: string; amount_in_cents: number; currency: string; customer_email?: string } }).data : undefined;
        if (tx && tx.reference === data.reference) { const { settlePayment } = await import("@/lib/payments.server"); seen = (await settlePayment(tx)).status; }
      } catch (e) { console.error("comprobante: consulta a Wompi", (e as Error).message); /* queda el aviso automático de Wompi */ }
    }
    const r = await openPurchase(data.reference, data.hasSession);
    return r.status === "PENDING" && seen ? { ...r, status: seen } : r;
  });

const GUEST_LOGIN_WINDOW_MS = 48 * 60 * 60 * 1000;

/**
 * Al volver de Wompi sin sesión: confirma el pago (crea la cuenta con el correo dado en Wompi si hace falta)
 * y, si la cuenta nació con este pago y nunca se ha usado, entrega un acceso de un solo uso.
 */
export const confirmGuestTransaction = createServerFn({ method: "POST" })
  .inputValidator(input => z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{5,80}$/) }).parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { settlePayment } = await import("@/lib/payments.server");
    const res = await fetchWompiTransaction(data.id);
    if (!res.ok) throw new Error("No se pudo consultar el pago en Wompi.");
    const tx = ((await res.json()) as { data?: { id: string; status: string; reference: string; amount_in_cents: number; currency: string; customer_email?: string } }).data;
    if (!tx) throw new Error("Transacción no encontrada.");
    const result = await settlePayment(tx);
    if (result.status === "UNKNOWN") throw new Error("Este pago no corresponde a EDUCALEX.");
    if (result.status !== "APPROVED") return { status: result.status };
    const { data: order } = await supabaseAdmin.from("payment_orders").select("user_id,created_at").eq("reference", tx.reference).maybeSingle();
    if (!order) return { status: "APPROVED", needsLogin: true as const, product: result.product ?? null };
    const { data: u } = await supabaseAdmin.auth.admin.getUserById(order.user_id);
    const user = u.user;
    const fresh = Date.now() - new Date(order.created_at).getTime() < GUEST_LOGIN_WINDOW_MS;
    if (!user?.email || user.app_metadata?.["guest_checkout"] !== true || user.last_sign_in_at || !fresh) {
      return { status: "APPROVED", needsLogin: true as const, product: result.product ?? null };
    }
    const link = await supabaseAdmin.auth.admin.generateLink({ type: "magiclink", email: user.email });
    const tokenHash = link.data.properties?.hashed_token;
    if (!tokenHash) return { status: "APPROVED", needsLogin: true as const, product: result.product ?? null };
    return { status: "APPROVED", tokenHash, email: user.email, product: result.product ?? null };
  });

/** Administración: revisar un pago de Wompi por su ID y activar el acceso si está aprobado. */
export const adminSettleTransaction = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ id: z.string().trim().regex(/^[A-Za-z0-9_-]{5,80}$/) }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (admin !== true) throw new Error("Solo administradoras.");
    const res = await fetchWompiTransaction(data.id);
    if (!res.ok) throw new Error(res.status === 401 ? "Wompi rechazó la llave privada (WOMPI_PRIVATE_KEY): revísala en Vercel." : `Wompi no encontró esa transacción (código ${res.status}). Revisa el ID (aparece en el correo del comprobante).`);
    const tx = ((await res.json()) as { data?: { id: string; status: string; reference: string; amount_in_cents: number; currency: string; customer_email?: string } }).data;
    if (!tx) throw new Error("Transacción no encontrada.");
    const { settlePayment, sendAccessEmail, logWompiEvent } = await import("@/lib/payments.server");
    const r = await settlePayment(tx);
    // Si el pago ya estaba registrado, reenvía el correo de acceso al comprador.
    let mail = r.mail;
    if (!mail && r.status === "APPROVED" && tx.customer_email) mail = await sendAccessEmail(tx.customer_email.trim().toLowerCase(), (getProduct(r.product ?? "")?.profiles[0]) ?? "");
    await logWompiEvent({ event: "activación manual", reference: tx.reference, transaction_id: tx.id, wompi_status: tx.status, http_status: 200, outcome: `pago ${r.status}`, detail: [r.product, r.detail, mail].filter(Boolean).join(" · ") });
    return { status: r.status, product: r.product ?? null, email: tx.customer_email ?? null, reference: tx.reference, wompiStatus: tx.status, mail: mail ?? null };
  });

/** Administración: últimos avisos de Wompi recibidos por EDUCALEX. */
export const adminWompiLog = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (admin !== true) throw new Error("Solo administradoras.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin.from("wompi_event_log" as never).select("received_at,event,reference,transaction_id,wompi_status,http_status,outcome,detail").order("received_at", { ascending: false }).limit(15);
    if (error) throw new Error("Falta crear la tabla del registro en Supabase (migración wompi_event_log).");
    return (data ?? []) as unknown as { received_at: string; event: string | null; reference: string | null; transaction_id: string | null; wompi_status: string | null; http_status: number; outcome: string; detail: string | null }[];
  });
