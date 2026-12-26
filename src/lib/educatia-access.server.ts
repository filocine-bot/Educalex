// Acceso a la inteligencia artificial de EducatIA (26 dic 2026): solo cuentas con un pago activo o administradoras.
// Se comprueba en el servidor, antes de gastar créditos. Las demás personas usan el modo guiado, que no tiene costo.
import { createClient } from "@supabase/supabase-js";
import { PUBLIC_SUPABASE_PUBLISHABLE_KEY, PUBLIC_SUPABASE_URL } from "@/integrations/supabase/public-config";

export type EducatiaAccess = { allowed: true; userId: string } | { allowed: false; reason: "login" | "pay" | "unavailable" };

type Lookup = {
  userId(token: string): Promise<string | null>;
  products(userId: string): Promise<string[]>;
  isAdmin(userId: string): Promise<boolean>;
};

/** Consultas con la sesión de la propia persona: las reglas de Supabase (RLS) solo le dejan ver sus compras. */
function supabaseLookup(token: string): Lookup | null {
  const url = PUBLIC_SUPABASE_URL || process.env["SUPABASE_URL"];
  const key = PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return null;
  const db = createClient(url, key, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false, autoRefreshToken: false } });
  return {
    async userId(t) { const { data, error } = await db.auth.getClaims(t); return error ? null : data?.claims?.sub ?? null; },
    async products(id) { const { data, error } = await db.from("premium_access").select("product").eq("user_id", id); if (error) throw error; return (data ?? []).map(r => r.product as string); },
    async isAdmin(id) { const { data, error } = await db.rpc("has_role", { _user_id: id, _role: "admin" }); if (error) throw error; return data === true; },
  };
}

/** Ante cualquier duda o falla responde que no: así nunca se gastan créditos sin comprobar el pago. */
export async function educatiaAccess(request: Request, makeLookup: (token: string) => Lookup | null = supabaseLookup): Promise<EducatiaAccess> {
  const token = /^Bearer (\S+)$/.exec(request.headers.get("authorization") ?? "")?.[1];
  if (!token || token.split(".").length !== 3) return { allowed: false, reason: "login" };
  try {
    const lookup = makeLookup(token);
    if (!lookup) return { allowed: false, reason: "unavailable" };
    const userId = await lookup.userId(token);
    if (!userId) return { allowed: false, reason: "login" };
    if ((await lookup.products(userId)).length > 0 || (await lookup.isAdmin(userId))) return { allowed: true, userId };
    return { allowed: false, reason: "pay" };
  } catch (e) {
    console.error("educatia-access", (e as Error)?.message);
    return { allowed: false, reason: "unavailable" };
  }
}
