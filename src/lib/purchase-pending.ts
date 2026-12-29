import { supabase } from "@/integrations/supabase/client";

/** Comprobante de la compra en curso, guardado solo en el navegador que tocó «Pagar». */
export type PendingPurchase = { reference: string; claim: string; returnPath: string; at: number };
type Claimed = { status: string; product?: string; tokenHash?: string; needsLogin?: boolean };
type Ask = (d: { reference: string; claim: string; id?: string; hasSession: boolean }) => Promise<Claimed>;
const KEY = "educalex-activar-compra", DONE = "educalex-compra-activada", MAX_MS = 48 * 60 * 60 * 1000;

export function savePending(p: Omit<PendingPurchase, "at">) { try { localStorage.setItem(KEY, JSON.stringify({ ...p, at: Date.now() })); } catch { /* sin almacenamiento: queda el camino anterior */ } }
export function readPending(): PendingPurchase | null {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? "null") as PendingPurchase | null;
    if (!p?.reference || !p.claim) return null;
    if (Date.now() - p.at > MAX_MS) { localStorage.removeItem(KEY); return null; }
    return p;
  } catch { return null; }
}
const clearPending = (reference: string) => { try { if (readPending()?.reference === reference) localStorage.removeItem(KEY); } catch { /* nada */ } };
export type DonePurchase = { id: string; product: string | null; returnPath: string; seen?: boolean };
export function readDone(id?: string): DonePurchase | null { try { const d = JSON.parse(sessionStorage.getItem(DONE) ?? "null") as DonePurchase | null; return d && (id === undefined || d.id === id) ? d : null; } catch { return null; } }
export function markSeen() { try { const d = readDone(); if (d) sessionStorage.setItem(DONE, JSON.stringify({ ...d, seen: true })); } catch { /* nada */ } }

let running: Promise<Claimed | null> | null = null;
/** Pregunta si la compra ya se aprobó y, si es así, abre la cuenta. Un solo intento a la vez. */
export function activatePurchase(ask: Ask, o: { id?: string; hasSession: boolean }): Promise<Claimed | null> {
  running ??= run(ask, o).finally(() => { running = null; });
  return running;
}
async function run(ask: Ask, o: { id?: string; hasSession: boolean }): Promise<Claimed | null> {
  const p = readPending();
  if (!p) return null;
  const body = { reference: p.reference, claim: p.claim, hasSession: o.hasSession, ...(o.id ? { id: o.id } : {}) };
  let r = await ask(body);
  if (r.status !== "APPROVED") return r;
  // Se anota antes de abrir la sesión, porque al abrirla la página se vuelve a montar.
  const done: DonePurchase = { id: o.id ?? "", product: r.product ?? null, returnPath: p.returnPath };
  const note = () => { try { sessionStorage.setItem(DONE, JSON.stringify(done)); } catch { /* nada */ } };
  if (r.needsLogin) { clearPending(p.reference); return r; }
  note();
  // El correo de acceso puede salir en el mismo instante y reemplazar la clave: se pide otra y se reintenta.
  for (let i = 0; r.tokenHash; i++) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: r.tokenHash, type: "magiclink" });
    if (!error) break;
    if (i >= 2) { try { sessionStorage.removeItem(DONE); } catch { /* nada */ } return { status: "APPROVED", needsLogin: true, ...(r.product ? { product: r.product } : {}) }; }
    await new Promise(ok => setTimeout(ok, 1200));
    r = await ask(body);
  }
  clearPending(p.reference);
  return r;
}
