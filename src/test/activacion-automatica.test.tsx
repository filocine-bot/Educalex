// Pagar y ver las carpetas abiertas SIN correo (29 dic 2026).
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Row = Record<string, unknown>;
type U = { id: string; email: string; last_sign_in_at?: string; app_metadata?: Row };
const db = vi.hoisted(() => ({ orders: [] as Record<string, unknown>[], access: [] as Record<string, unknown>[], users: [] as { id: string; email: string; last_sign_in_at?: string }[] }));
const ui = vi.hoisted(() => ({ user: null as null | { id: string }, claim: vi.fn(), verify: vi.fn(), navigate: vi.fn(), id: "tx-12345" }));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: {
  from: (t: string) => { const rows = t === "payment_orders" ? db.orders : db.access; return {
    select: () => ({ eq: (k: string, v: unknown) => ({ maybeSingle: async () => ({ data: rows.find(r => r[k] === v) ?? null, error: null }) }) }),
    upsert: async (r: Row) => { if (!rows.some(x => x["user_id"] === r["user_id"] && x["product"] === r["product"])) rows.push(r); return { error: null }; } }; },
  auth: { admin: {
    getUserById: async (id: string) => ({ data: { user: db.users.find(u => u.id === id) ?? null } }),
    createUser: async ({ email }: U) => { if (db.users.some(u => u.email === email)) return { data: { user: null }, error: {} }; const u = { id: `n${db.users.length}`, email }; db.users.push(u); return { data: { user: u } }; },
    generateLink: async ({ email }: { email: string }) => ({ data: { user: db.users.find(u => u.email === email), properties: { hashed_token: `llave:${email}` } } }),
  } } } }));
vi.mock("@/integrations/supabase/client", () => ({ supabaseConfigured: true, supabase: { auth: { verifyOtp: ui.verify } } }));
vi.mock("@/components/account-session", () => ({ useAccount: () => ({ user: ui.user, loading: false }) }));
vi.mock("@tanstack/react-start", async o => ({ ...(await o<object>()), useServerFn: () => ui.claim }));
vi.mock("@tanstack/react-router", () => ({ createFileRoute: () => (o: object) => ({ ...o, useSearch: () => ({ id: ui.id, volver: "/simulacros/director-rural" }) }), Link: ({ to, children }: { to: string; children: React.ReactNode }) => <a href={to}>{children}</a>, useNavigate: () => ui.navigate, useRouterState: () => "/" }));

import { claimFor, claimIsValid, openPurchase, PASS_DOMAIN } from "@/lib/purchase-claim.server";
import { guestReference } from "@/lib/payments";
import { readPending, savePending } from "@/lib/purchase-pending";
import { Route } from "@/routes/pago.resultado";
import { PurchaseActivation } from "@/components/purchase-activation";

const now = () => new Date().toISOString();
beforeEach(() => { process.env["SUPABASE_SERVICE_ROLE_KEY"] = "clave-de-prueba"; db.orders.length = db.access.length = db.users.length = 0; ui.user = null; ui.claim.mockReset(); ui.verify.mockReset(); ui.verify.mockResolvedValue({ error: null }); localStorage.clear(); sessionStorage.clear(); });
afterEach(cleanup);

describe("comprobante de compra", () => {
  it("solo sirve para su propia compra", async () => {
    const a = guestReference("completo-rector"), b = guestReference("completo-rector"); const c = await claimFor(a);
    expect(await claimIsValid(a, c)).toBe(true); expect(await claimIsValid(b, c)).toBe(false); expect(await claimIsValid(a, "0".repeat(64))).toBe(false);
  });
  it("sin pago aprobado no abre nada", async () => {
    expect((await openPurchase("EDX-nadaaaaaa", false)).tokenHash).toBeUndefined();
    db.orders.push({ reference: "EDX-pendiente1", user_id: "u", product: "completo-rector", status: "PENDING", created_at: now() });
    expect(await openPurchase("EDX-pendiente1", false)).toEqual({ status: "PENDING" });
  });
  it("cuenta registrada que nunca abrió su correo: entra directo", async () => {
    const ref = guestReference("completo-rector"); db.users.push({ id: "u", email: "ana@x.co" }); db.orders.push({ reference: ref, user_id: "u", product: "completo-rector", status: "APPROVED", created_at: now() });
    expect((await openPurchase(ref, false)).tokenHash).toBe("llave:ana@x.co");
  });
  it("cuenta ya usada: nunca entrega esa cuenta, sino un pase con el producto comprado", async () => {
    const ref = guestReference("completo-rector"); db.users.push({ id: "admin", email: "duena@x.co", last_sign_in_at: now() }); db.orders.push({ reference: ref, user_id: "admin", product: "completo-rector", status: "APPROVED", created_at: now() });
    const r = await openPurchase(ref, false); await openPurchase(ref, false);
    expect(r.tokenHash).toBe(`llave:${ref.toLowerCase()}@${PASS_DOMAIN}`); expect(r.tokenHash).not.toContain("duena");
    expect(db.access).toHaveLength(1); expect(db.access[0]).toMatchObject({ product: "completo-rector" }); expect(db.users).toHaveLength(2);
  });
  it("después de 48 horas pide entrar con el correo", async () => {
    const ref = guestReference("completo-rector"); db.users.push({ id: "u", email: "a@x.co" }); db.orders.push({ reference: ref, user_id: "u", product: "completo-rector", status: "APPROVED", created_at: new Date(Date.now() - 49 * 3600e3).toISOString() });
    expect(await openPurchase(ref, false)).toMatchObject({ needsLogin: true });
  });
});

const Page = (Route as unknown as { component: React.ComponentType }).component;
const buy = () => savePending({ reference: "EDX-G-completo-rector-abcdefabcdef", claim: "a".repeat(64), returnPath: "/simulacros/director-rural" });
describe("al volver de Wompi", () => {
  it("entra sola y ofrece las carpetas, también después de volver a montarse con la sesión", async () => {
    buy(); ui.claim.mockResolvedValue({ status: "APPROVED", product: "completo-rector", tokenHash: "k" });
    const v = render(<Page />);
    expect(await screen.findByText(/Tus carpetas están abiertas/)).toBeTruthy(); await waitFor(() => expect(readPending()).toBeNull());
    v.unmount(); ui.user = { id: "u" }; render(<Page />);
    expect(await screen.findByText(/Tus carpetas están abiertas/)).toBeTruthy();
    expect(screen.getByText(/Abrir mis carpetas/).closest("a")?.getAttribute("href")).toBe("/simulacros/director-rural"); expect(ui.claim).toHaveBeenCalledTimes(1);
  });
  it("si el correo reemplaza la clave, pide otra y entra", async () => {
    buy(); ui.claim.mockResolvedValue({ status: "APPROVED", product: "completo-rector", tokenHash: "k" }); ui.verify.mockResolvedValueOnce({ error: { message: "expired" } });
    render(<Page />); expect(await screen.findByText(/Tus carpetas están abiertas/, {}, { timeout: 4000 })).toBeTruthy(); expect(ui.claim).toHaveBeenCalledTimes(2);
  });
  it("PSE en proceso: espera y abre al aprobarse", async () => {
    buy(); ui.claim.mockResolvedValueOnce({ status: "PENDING" }).mockResolvedValue({ status: "APPROVED", product: "completo-rector", tokenHash: "k" });
    render(<Page />); expect(await screen.findByText("Pago en proceso")).toBeTruthy();
    expect(await screen.findByText(/Tus carpetas están abiertas/, {}, { timeout: 7000 })).toBeTruthy();
  }, 12000);
  it("si cerró Wompi y volvió por su cuenta, también se abren", async () => {
    buy(); ui.claim.mockResolvedValue({ status: "APPROVED", product: "completo-rector", tokenHash: "k" });
    const v = render(<PurchaseActivation />); await waitFor(() => expect(readPending()).toBeNull());
    ui.user = { id: "u" }; await act(async () => { v.unmount(); }); render(<PurchaseActivation />);
    expect(await screen.findByText(/Tus carpetas están abiertas/)).toBeTruthy();
  });
});
