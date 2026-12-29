import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminBuyerAccess, adminLookupAccount, adminResetAccount } from "@/lib/devices.functions";
import { adminSettleTransaction, adminWompiLog } from "@/lib/payments.functions";

type Info = Awaited<ReturnType<typeof adminLookupAccount>>;
const fmt = (iso: string) => new Date(iso).toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" });

/** Consultar una cuenta por correo y liberar sus dispositivos o reiniciar sus intentos. */
export function AdminAccountTools() {
  const lookup = useServerFn(adminLookupAccount);
  const reset = useServerFn(adminResetAccount);
  const [email, setEmail] = useState("");
  const [info, setInfo] = useState<Info | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function search(e?: FormEvent) {
    e?.preventDefault(); setBusy(true); setMsg("");
    try { setInfo(await lookup({ data: { email } })); } catch (err) { setInfo(null); setMsg((err as Error).message); } finally { setBusy(false); }
  }
  async function doReset(what: "devices" | "attempts") {
    const label = what === "devices" ? "liberar todos los dispositivos" : "reiniciar los intentos de los niveles pagados";
    if (!window.confirm(`¿Seguro que quieres ${label} de ${email}?`)) return;
    setBusy(true); setMsg("");
    try { await reset({ data: { email, what } }); setMsg(what === "devices" ? "Dispositivos liberados. La persona puede entrar desde un equipo nuevo." : "Intentos reiniciados."); await search(); }
    catch (err) { setMsg((err as Error).message); } finally { setBusy(false); }
  }
  return <section className="admin-tools space-y-4" aria-labelledby="admin-tools-title">
    <h2 id="admin-tools-title" className="text-xl font-bold">Dispositivos e intentos de una cuenta</h2>
    <form onSubmit={search} className="flex flex-wrap gap-2">
      <label htmlFor="admin-email" className="sr-only">Correo de la cuenta</label>
      <Input id="admin-email" type="email" required placeholder="correo@ejemplo.com" value={email} onChange={e => setEmail(e.target.value)} className="max-w-sm" />
      <Button type="submit" disabled={busy}>{busy ? "Buscando…" : "Buscar"}</Button>
    </form>
    {msg && <p role="status">{msg}</p>}
    {info && <div className="space-y-3">
      <p><strong>{info.email}</strong></p>
      <div>
        <h3 className="font-semibold">Dispositivos ({info.devices.length} de 3)</h3>
        {info.devices.length ? <ul className="list-disc pl-5">{info.devices.map(d => <li key={d.id}>{d.label} · desde {fmt(d.first)} · último uso {fmt(d.last)}</li>)}</ul> : <p>Ninguno registrado.</p>}
        <Button variant="outline" disabled={busy || !info.devices.length} onClick={() => void doReset("devices")}>Liberar dispositivos</Button>
      </div>
      <div>
        <h3 className="font-semibold">Intentos de niveles pagados</h3>
        {Object.keys(info.attempts).length ? <ul className="list-disc pl-5">{Object.entries(info.attempts).map(([k, v]) => { const [bank, lvl] = k.split(":"); return <li key={k}>{bank} · nivel {lvl === "2" ? "Intermedio" : "Avanzado"}: {v} de 3</li>; })}</ul> : <p>No ha usado intentos.</p>}
        <Button variant="outline" disabled={busy || !Object.keys(info.attempts).length} onClick={() => void doReset("attempts")}>Reiniciar intentos</Button>
      </div>
    </div>}
  </section>;
}

/** Revisar y activar un pago de Wompi por su ID. */
export function AdminPaymentFix() {
  const settle = useServerFn(adminSettleTransaction);
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function run(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    try {
      const r = await settle({ data: { id } });
      setMsg(r.status === "APPROVED" ? `Pago aprobado y acceso activo (${r.product ?? "producto"}) para ${r.email ?? "el correo del pago"}. ${r.mail === "correo enviado" ? "Se le envió el enlace de acceso." : `Atención: ${r.mail ?? "no se envió el correo"}.`}` : `Wompi reporta el pago como ${r.wompiStatus}. Resultado: ${r.status}.`);
    } catch (err) { setMsg((err as Error).message); } finally { setBusy(false); }
  }
  return <section className="admin-tools space-y-3" aria-labelledby="admin-pay-title">
    <h2 id="admin-pay-title" className="text-xl font-bold">Activar un pago de Wompi</h2>
    <p className="text-sm">Si alguien pagó y no se le activó el acceso, pega aquí el ID de la transacción (está en el comprobante de Wompi, por ejemplo 12345-1795…-67890).</p>
    <form onSubmit={run} className="flex flex-wrap gap-2">
      <label htmlFor="admin-tx" className="sr-only">ID de la transacción</label>
      <Input id="admin-tx" required placeholder="ID de la transacción" value={id} onChange={e => setId(e.target.value)} className="max-w-sm" />
      <Button type="submit" disabled={busy}>{busy ? "Revisando…" : "Revisar y activar"}</Button>
    </form>
    {msg && <p role="status">{msg}</p>}
  </section>;
}

type LogRow = Awaited<ReturnType<typeof adminWompiLog>>[number];
/** Últimos avisos de Wompi: permite ver si llegan, si la firma coincide y si se envió el correo. */
export function AdminWompiLog() {
  const load = useServerFn(adminWompiLog);
  const [rows, setRows] = useState<LogRow[] | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function refresh() { setBusy(true); setMsg(""); try { setRows(await load()); } catch (e) { setRows(null); setMsg((e as Error).message); } finally { setBusy(false); } }
  return <section className="admin-tools space-y-3" aria-labelledby="admin-log-title">
    <h2 id="admin-log-title" className="text-xl font-bold">Avisos de pago recibidos (Wompi)</h2>
    <p className="text-sm">Cada vez que Wompi avisa un pago, queda aquí el resultado: si llegó, si la clave coincidió, si se activó el acceso y si se envió el correo.</p>
    <Button type="button" onClick={() => void refresh()} disabled={busy}>{busy ? "Cargando…" : "Ver los últimos avisos"}</Button>
    {msg && <p role="status">{msg}</p>}
    {rows && (rows.length === 0 ? <p>Aún no ha llegado ningún aviso de Wompi.</p> : <div className="overflow-x-auto"><table className="w-full text-sm border-collapse">
      <thead><tr className="text-left"><th className="p-1 border-b">Fecha</th><th className="p-1 border-b">Estado</th><th className="p-1 border-b">Resultado</th><th className="p-1 border-b">Detalle</th></tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}><td className="p-1 border-b whitespace-nowrap">{new Date(r.received_at).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" })}</td><td className="p-1 border-b">{r.http_status}</td><td className="p-1 border-b">{r.outcome}{r.wompi_status ? ` (${r.wompi_status})` : ""}</td><td className="p-1 border-b">{[r.event, r.detail, r.transaction_id].filter(Boolean).join(" · ")}</td></tr>)}</tbody>
    </table></div>)}
  </section>;
}

const ORDER_ES: Record<string, string> = { APPROVED: "aprobado", PENDING: "sin terminar", DECLINED: "rechazado", VOIDED: "anulado", ERROR: "con error" };
/** Alguien pagó y no ve sus carpetas: revisar su compra y enviarle el acceso por WhatsApp. */
export function AdminBuyerAccess() {
  const run = useServerFn(adminBuyerAccess);
  const [email, setEmail] = useState("");
  const [r, setR] = useState<Awaited<ReturnType<typeof adminBuyerAccess>> | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function go(link: boolean) { setBusy(true); setMsg(""); try { setR(await run({ data: { email, link } })); } catch (e) { setMsg((e as Error).message); if (!link) setR(null); } finally { setBusy(false); } }
  const text = r?.url ? `Hola, tu preparación en EDUCALEX ya está activa. Toca este enlace y luego «Abrir mis carpetas»: ${r.url}` : "";
  return <section className="admin-tools space-y-3" aria-labelledby="admin-buyer-title">
    <h2 id="admin-buyer-title" className="text-xl font-bold">Alguien pagó y no ve sus carpetas</h2>
    <p className="text-sm">Escribe el correo con el que pagó. Verás si tiene la compra activa y podrás enviarle el acceso por WhatsApp, sin depender del correo.</p>
    <form onSubmit={(e: FormEvent) => { e.preventDefault(); void go(false); }} className="flex flex-wrap gap-2">
      <label htmlFor="admin-buyer" className="sr-only">Correo de la persona</label>
      <Input id="admin-buyer" type="email" required placeholder="correo de la persona" value={email} onChange={e => { setEmail(e.target.value); setR(null); }} className="max-w-sm" />
      <Button type="submit" disabled={busy}>{busy ? "Revisando…" : "Revisar"}</Button>
    </form>
    {msg && <p role="alert">{msg}</p>}
    {r && <div className="space-y-2">
      <p><strong>{r.products.length > 0 ? "✅ Sus carpetas están activas." : "⚠️ No tiene ninguna compra activa."}</strong> {r.lastSignIn ? `Último ingreso: ${new Date(r.lastSignIn).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" })}.` : "Nunca ha entrado a su cuenta: por eso las ve en candado."}</p>
      {r.orders.length > 0 && <ul className="text-sm list-disc pl-5">{r.orders.map((o, i) => <li key={i}>{new Date(o.created_at).toLocaleDateString("es-CO")} · {o.product.replace("completo-", "")} · pago {ORDER_ES[o.status] ?? o.status}</li>)}</ul>}
      {r.products.length > 0 ? <Button type="button" disabled={busy} onClick={() => void go(true)}>Crear enlace de acceso</Button> : <p className="text-sm">Copia el ID del pago desde Wompi y úsalo en «Activar un pago de Wompi».</p>}
      {r.url && <><p className="text-sm"><strong>Envíalo solo a esa persona:</strong> abre su cuenta. Sirve una vez y vence pronto.</p>
        <textarea readOnly rows={4} className="w-full max-w-xl border rounded p-2 text-sm" value={text} onFocus={e => e.currentTarget.select()} aria-label="Mensaje para WhatsApp" />
        <p><a className="underline font-bold" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">Abrir WhatsApp con el mensaje</a></p></>}
    </div>}
  </section>;
}
