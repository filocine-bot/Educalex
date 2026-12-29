import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Marketing, publicidad y ventas. Solo LEE las tablas de pagos (payment_orders, premium_access):
 * no cambia Wompi, ni pagos, ni accesos. Las tablas propias se crean con supabase/migracion-2026-12-10-marketing.sql.
 */
export const MK_EVENTS = ["visita", "programa", "simulacro_inicio", "simulacro_fin", "clic_comprar", "clic_whatsapp", "registro"] as const;
const PROGRAMS = ["ingreso-docente", "ascenso-reubicacion", "rector", "coordinador"] as const;
const short = (n: number) => z.string().trim().max(n).optional().nullable();

/** Evento anónimo de medición propia (sin datos personales). Si la tabla no existe, no hace nada. */
export const trackMarketingEvent = createServerFn({ method: "POST" })
  .inputValidator(input => z.object({
    event: z.enum(MK_EVENTS), path: short(160), program: z.enum(PROGRAMS).optional().nullable(),
    source: short(60), medium: short(60), campaign: short(80), device: z.enum(["celular", "tableta", "computador"]).optional().nullable(),
  }).parse(input))
  .handler(async ({ data }) => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      await supabaseAdmin.from("marketing_events" as never).insert(data as never);
    } catch { /* la medición nunca bloquea la página */ }
    return { ok: true as const };
  });

async function requireAdmin(context: unknown) {
  const ctx = context as { supabase: { rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown }> }; userId: string };
  const { data } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (data !== true) throw new Error("Solo administradoras.");
}

type Ev = { at: string; event: string; program: string | null; source: string | null; medium: string | null; campaign: string | null; device: string | null };
const count = <T,>(xs: T[], key: (x: T) => string | null | undefined) => {
  const m: Record<string, number> = {};
  for (const x of xs) { const k = key(x) || "Sin dato"; m[k] = (m[k] ?? 0) + 1; }
  return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ name, n }));
};

/** Panel: datos reales del periodo. Lo que no existe se informa como faltante, nunca se inventa. */
export const adminMarketingData = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ days: z.number().int().min(1).max(366) }).parse(input))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - data.days * 86400000).toISOString();
    const missing: string[] = [];

    // Eventos propios
    let events: Ev[] = [];
    const ev = await supabaseAdmin.from("marketing_events" as never).select("at,event,program,source,medium,campaign,device").gte("at", since).order("at", { ascending: false }).limit(20000);
    if (ev.error) missing.push("marketing_events"); else events = (ev.data ?? []) as unknown as Ev[];
    const of = (e: string) => events.filter(x => x.event === e);
    const byDay: Record<string, number> = {};
    for (const v of of("visita")) { const d = v.at.slice(0, 10); byDay[d] = (byDay[d] ?? 0) + 1; }

    // Pagos (solo lectura)
    const po = await supabaseAdmin.from("payment_orders").select("reference,user_id,product,amount_in_cents,status,created_at").gte("created_at", since).order("created_at", { ascending: false }).limit(5000);
    const orders = po.data ?? [];
    const approved = orders.filter(o => o.status === "APPROVED");
    const declined = orders.filter(o => ["DECLINED", "VOIDED", "ERROR"].includes(o.status));
    const pendingOld = orders.filter(o => o.status === "PENDING" && Date.now() - Date.parse(o.created_at) > 3600000);
    const revenue: Record<string, { n: number; cop: number }> = {};
    for (const o of approved) { const r = revenue[o.product] ?? { n: 0, cop: 0 }; r.n++; r.cop += Math.round(o.amount_in_cents / 100); revenue[o.product] = r; }

    // Cuentas registradas (clientes potenciales) y su estado
    const users: { id: string; email: string; created_at: string; last_sign_in_at: string | null }[] = [];
    for (let page = 1; page <= 10; page++) {
      const { data: ul, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) break;
      for (const u of ul.users) if (!u.email?.endsWith("@pase.educalex.co")) users.push({ id: u.id, email: u.email ?? "", created_at: u.created_at, last_sign_in_at: u.last_sign_in_at ?? null });
      if (ul.users.length < 1000) break;
    }
    const { data: profiles } = await supabaseAdmin.from("profiles").select("id,preparation_path");
    const { data: access } = await supabaseAdmin.from("premium_access").select("user_id,product");
    const { data: attempts } = await supabaseAdmin.from("exam_attempts").select("user_id").limit(20000);
    const fu = await supabaseAdmin.from("marketing_followups" as never).select("user_id,status,consent,notes");
    if (fu.error) missing.push("marketing_followups");
    const follow = new Map(((fu.data ?? []) as unknown as { user_id: string; status: string; consent: boolean; notes: string | null }[]).map(f => [f.user_id, f]));
    const prof = new Map((profiles ?? []).map(p => [p.id, p.preparation_path]));
    const bought = new Map<string, string[]>();
    for (const a of access ?? []) bought.set(a.user_id, [...(bought.get(a.user_id) ?? []), a.product]);
    const tries = new Map<string, number>();
    for (const a of (attempts ?? []) as { user_id: string }[]) tries.set(a.user_id, (tries.get(a.user_id) ?? 0) + 1);
    const leads = users.sort((a, b) => b.created_at.localeCompare(a.created_at)).map(u => ({
      ...u, program: prof.get(u.id) ?? null, products: bought.get(u.id) ?? [], attempts: tries.get(u.id) ?? 0,
      status: follow.get(u.id)?.status ?? (bought.has(u.id) ? "Compró" : "Sin contactar"), consent: follow.get(u.id)?.consent ?? false, notes: follow.get(u.id)?.notes ?? "",
    }));
    const newLeads = leads.filter(l => l.created_at >= since).length;

    // Campañas
    const cp = await supabaseAdmin.from("marketing_campaigns" as never).select("*").order("updated_at", { ascending: false });
    if (cp.error) missing.push("marketing_campaigns");

    return {
      days: data.days, missing,
      events: {
        total: events.length, visits: of("visita").length, programViews: count(of("programa"), e => e.program),
        trialStart: of("simulacro_inicio").length, trialEnd: of("simulacro_fin").length,
        buyClicks: of("clic_comprar").length, buyByProgram: count(of("clic_comprar"), e => e.program),
        whatsapp: of("clic_whatsapp").length, signups: of("registro").length,
        sources: count(of("visita"), e => e.source), devices: count(of("visita"), e => e.device), campaigns: count(events.filter(e => e.campaign), e => e.campaign),
        byDay: Object.entries(byDay).sort((a, b) => a[0].localeCompare(b[0])).map(([day, n]) => ({ day, n })),
      },
      payments: { orders: orders.length, approved: approved.length, declined: declined.length, abandoned: pendingOld.length, revenue: Object.entries(revenue).map(([product, r]) => ({ product, ...r })), revenueTotal: Object.values(revenue).reduce((s, r) => s + r.cop, 0), ordersError: po.error ? po.error.message : null },
      leads, newLeads,
      campaigns: (cp.data ?? []) as unknown as Campaign[],
    };
  });

export type Campaign = { id?: string; program: string; platform: string; name: string; objective: string | null; audience: string | null; daily_budget: number; total_budget: number; start_date: string | null; end_date: string | null; spend: number; leads: number; attributed_sales: number; attributed_revenue: number; status: string; notes: string | null };

export const adminSaveCampaign = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({
    id: z.string().uuid().optional(), program: z.enum(PROGRAMS), platform: z.enum(["Facebook", "Instagram", "Facebook e Instagram", "Google Ads"]), name: z.string().trim().min(2).max(120),
    objective: short(160), audience: short(400), daily_budget: z.number().min(0).max(1e9), total_budget: z.number().min(0).max(1e10),
    start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(), end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
    spend: z.number().min(0).max(1e10), leads: z.number().int().min(0).max(1e7), attributed_sales: z.number().int().min(0).max(1e7), attributed_revenue: z.number().min(0).max(1e10),
    status: z.enum(["Borrador", "Lista", "Activa", "Pausada", "Terminada"]), notes: short(1000),
  }).parse(input))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const row = { ...data, updated_at: new Date().toISOString() };
    const { error } = await supabaseAdmin.from("marketing_campaigns" as never).upsert(row as never);
    if (error) throw new Error("No se pudo guardar. ¿Ya ejecutaste la migración de marketing en Supabase?");
    return { ok: true as const };
  });

export const adminDeleteCampaign = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("marketing_campaigns" as never).delete().eq("id", data.id);
    if (error) throw new Error("No se pudo borrar.");
    return { ok: true as const };
  });

export const adminSaveFollowup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ user_id: z.string().uuid(), status: z.enum(["Sin contactar", "Contactado", "Interesado", "Compró", "No interesado"]), consent: z.boolean(), notes: short(1000) }).parse(input))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("marketing_followups" as never).upsert({ ...data, updated_at: new Date().toISOString() } as never);
    if (error) throw new Error("No se pudo guardar. ¿Ya ejecutaste la migración de marketing en Supabase?");
    return { ok: true as const };
  });
