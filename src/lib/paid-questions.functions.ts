// Entrega de preguntas PAGADAS desde el servidor.
// El navegador nunca recibe el banco completo: pide cada bloque o simulacro y el servidor
// solo lo entrega si la persona tiene la preparación completa de ese perfil (o es administradora).
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { MAX_LEVEL, unlockedLevel } from "@/lib/payments";
import type { SupabaseClient } from "@supabase/supabase-js";

const PROFILE = z.enum(["ingreso-docente", "ascenso-reubicacion", "rector", "coordinador"]);
const NO_ACCESS = "Este contenido requiere la preparación completa. Si ya pagaste, ingresa con el correo que usaste en Wompi.";

async function isAdmin(supabase: SupabaseClient, userId: string) {
  const { data } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  return data === true;
}

async function canOpen(supabase: SupabaseClient, userId: string, profile: z.infer<typeof PROFILE>) {
  if (await isAdmin(supabase, userId)) return true;
  const { data } = await supabase.from("premium_access").select("product").eq("user_id", userId);
  return unlockedLevel((data ?? []).map(a => a.product as string), profile) >= MAX_LEVEL;
}

/** Un bloque de 10 preguntas de un componente del simulacro. */
export const getPaidBlock = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ profile: PROFILE, component: z.string().max(40), block: z.number().int().min(0).max(99) }).parse(input))
  .handler(async ({ data, context }) => {
    if (!(await canOpen(context.supabase as unknown as SupabaseClient, context.userId, data.profile))) throw new Error(NO_ACCESS);
    const { examComponents, blocksOf } = await import("@/lib/exam-components");
    const comp = examComponents(data.profile).find(c => c.id === data.component);
    const block = comp ? blocksOf(comp)[data.block] : undefined;
    if (!block) throw new Error("Ese bloque no existe.");
    return { questions: block.questions };
  });

/** Simulacro completo con tiempo (40 preguntas). */
export const getTimedExam = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ profile: PROFILE, area: z.string().max(40).regex(/^[a-z-]+$/).optional() }).parse(input))
  .handler(async ({ data, context }) => {
    if (!(await canOpen(context.supabase as unknown as SupabaseClient, context.userId, data.profile))) throw new Error(NO_ACCESS);
    // Simulacro por área (21 dic 2026): 40 del banco de 410 del área elegida, en la proporción del banco.
    if (data.area) {
      const { areaTimedBank, areaVersion } = await import("@/lib/area-simulacro.server");
      const a = areaTimedBank(data.profile, data.area);
      if (a) return { title: a.title, questions: a.questions, version: areaVersion(data.area) };
    }
    const { timedBank } = await import("@/lib/simulation-bank");
    const b = timedBank(data.profile);
    return { title: b.title, questions: b.questions, version: undefined as string | undefined };
  });

/** Preguntas de una entrega anterior del simulacro con tiempo, para revisar el detalle. */
export const getResultBank = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(input => z.object({ profile: PROFILE, version: z.string().max(60).optional() }).parse(input))
  .handler(async ({ data, context }) => {
    if (!(await canOpen(context.supabase as unknown as SupabaseClient, context.userId, data.profile))) throw new Error(NO_ACCESS);
    const { timedBankForVersion } = await import("@/lib/area-simulacro.server");
    const b = timedBankForVersion(data.profile, data.version);
    return { title: b.title, questions: b.questions };
  });

/** Revisión de preguntas: solo administradoras. Trae cada perfil completo (modo juego + todos los componentes del simulacro). */
export const getAdminQuestions = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    if (!(await isAdmin(context.supabase as unknown as SupabaseClient, context.userId))) throw new Error("Solo para administradoras.");
    const { questionsFor } = await import("@/lib/game-engine");
    const { examComponents } = await import("@/lib/exam-components");
    type Q = ReturnType<typeof questionsFor>[number];
    const profiles = ["ingreso-docente", "ascenso-reubicacion", "rector", "coordinador"] as const;
    const banks: Record<string, Q[]> = { "nucleo-comun": questionsFor("nucleo-comun") };
    const components: Record<string, { id: string; title: string; ids: string[] }[]> = {};
    for (const p of profiles) {
      const comps = examComponents(p);
      const seen = new Map<string, Q>();
      for (const q of questionsFor(p)) seen.set(q.id, q);
      for (const c of comps) for (const q of c.questions) if (!seen.has(q.id)) seen.set(q.id, q);
      banks[p] = [...seen.values()];
      components[p] = comps.map(c => ({ id: c.id, title: c.title, ids: c.questions.map(q => q.id) }));
    }
    return { banks, components };
  });
