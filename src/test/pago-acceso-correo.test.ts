// Después de un pago aprobado: se abren las carpetas y sale UN correo, con o sin sesión (29 dic 2026).
import { beforeEach, describe, expect, it, vi } from "vitest";

type Row = Record<string, unknown>;
const db = vi.hoisted(() => ({ orders: [] as Record<string, unknown>[], access: [] as Record<string, unknown>[], mails: [] as { email: string; to: string }[], users: [] as { id: string; email: string }[], failAccess: false }));
vi.mock("@/integrations/supabase/client.server", () => {
  const from = (table: string) => {
    const rows = table === "payment_orders" ? db.orders : db.access;
    return {
      select: () => ({ eq: (k: string, v: unknown) => ({ maybeSingle: async () => ({ data: rows.find(r => r[k] === v) ? { ...rows.find(r => r[k] === v) } : null, error: null }) }) }),
      insert: async (r: Row) => { if (rows.some(x => x["reference"] === r["reference"])) return { error: { code: "23505", message: "dup" } }; rows.push({ currency: "COP", status: "PENDING", ...r }); return { error: null }; },
      upsert: async (r: Row) => { if (db.failAccess) return { error: { message: "caída" } }; if (!rows.some(x => x["user_id"] === r["user_id"] && x["product"] === r["product"])) rows.push(r); return { error: null }; },
      update: (p: Row) => ({ eq: (k: string, v: unknown) => { const run = (not?: string) => { const m = rows.filter(r => r[k] === v && (!not || r["status"] !== not)); m.forEach(r => Object.assign(r, p)); return { data: m, error: null }; };
        return { neq: (_: string, n: string) => ({ select: async () => run(n) }), then: (ok: (x: unknown) => unknown) => Promise.resolve(run()).then(ok) }; } }),
    };
  };
  return { supabaseAdmin: { from, auth: {
    signInWithOtp: async ({ email, options }: { email: string; options: { emailRedirectTo: string } }) => { db.mails.push({ email, to: options.emailRedirectTo }); return { error: null }; },
    admin: {
      createUser: async ({ email }: { email: string }) => { if (db.users.some(u => u.email === email)) return { data: { user: null }, error: { message: "existe" } }; const u = { id: `u${db.users.length + 1}`, email }; db.users.push(u); return { data: { user: u }, error: null }; },
      generateLink: async ({ email }: { email: string }) => ({ data: { user: db.users.find(u => u.email === email) } }),
      getUserById: async (id: string) => ({ data: { user: db.users.find(u => u.id === id) ?? null } }),
    } } } };
});
import { grantIfApproved, mailAccountAccess, settlePayment } from "@/lib/payments.server";
import { getProduct, guestReference, PRICES, unlockedLevel } from "@/lib/payments";

const tx = (reference: string, amount: number, status = "APPROVED", email?: string) => ({ id: "tx-1", status, reference, amount_in_cents: amount * 100, currency: "COP", ...(email ? { customer_email: email } : {}) });
const products = (id: string) => db.access.filter(a => a["user_id"] === id).map(a => String(a["product"]));
beforeEach(() => { db.orders.length = 0; db.access.length = 0; db.mails.length = 0; db.users.length = 0; db.failAccess = false; });

describe("pago aprobado", () => {
  for (const p of ["ingreso-docente", "ascenso-reubicacion", "rector", "coordinador"] as const)
    it(`${p}, sin sesión: crea la cuenta, abre las carpetas y envía un correo`, async () => {
      const id = `completo-${p}`, ref = guestReference(id as never), t = tx(ref, getProduct(id)!.priceCOP!, "APPROVED", "Compra@Ejemplo.com");
      expect((await settlePayment(t)).status).toBe("APPROVED");
      await settlePayment(t); // Wompi repite el aviso
      expect(unlockedLevel(products("u1"), p)).toBe(3);
      expect(db.mails).toEqual([{ email: "compra@ejemplo.com", to: `https://www.educalex.co/simulacros/${p}` }]);
    });
  it("con la sesión abierta también envía el correo, una sola vez", async () => {
    db.users.push({ id: "u9", email: "ana@ejemplo.com" });
    db.orders.push({ reference: "EDX-1", user_id: "u9", product: "completo-rector", amount_in_cents: PRICES.directivo * 100, currency: "COP", status: "PENDING" });
    const t = tx("EDX-1", PRICES.directivo);
    const r = await settlePayment(t);
    expect(r.mail).toBe("correo enviado");
    const back = await grantIfApproved(t); // la página de regreso, un segundo después
    expect(back.first).toBe(false);
    if (back.first) await mailAccountAccess(back);
    expect(db.mails).toHaveLength(1);
    expect(unlockedLevel(products("u9"), "rector")).toBe(3);
  });
  it("pendiente: no abre ni envía; al aprobarse, sí", async () => {
    db.users.push({ id: "u9", email: "ana@ejemplo.com" });
    db.orders.push({ reference: "EDX-2", user_id: "u9", product: "completo-rector", amount_in_cents: PRICES.directivo * 100, currency: "COP", status: "PENDING" });
    await settlePayment(tx("EDX-2", PRICES.directivo, "PENDING"));
    expect(db.access).toHaveLength(0); expect(db.mails).toHaveLength(0);
    await settlePayment(tx("EDX-2", PRICES.directivo));
    expect(db.access).toHaveLength(1); expect(db.mails).toHaveLength(1);
  });
  it("si falla la activación, avisa el error y se completa en el siguiente aviso", async () => {
    const t = tx(guestReference("completo-rector" as never), PRICES.directivo, "APPROVED", "luz@ejemplo.com");
    db.failAccess = true; await expect(settlePayment(t)).rejects.toThrow("activar"); expect(db.mails).toHaveLength(0);
    db.failAccess = false; expect((await settlePayment(t)).status).toBe("APPROVED");
    expect(db.access).toHaveLength(1); expect(db.mails).toHaveLength(1);
  });
  it("un monto distinto no abre nada", async () => {
    const r = await settlePayment(tx(guestReference("completo-rector" as never), 1000, "APPROVED", "x@ejemplo.com"));
    expect(r.status).toBe("ERROR"); expect(db.access).toHaveLength(0); expect(db.mails).toHaveLength(0);
  });
});
