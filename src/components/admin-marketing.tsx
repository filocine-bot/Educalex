import { useCallback, useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Copy, Download, RefreshCw, Save, Trash2 } from "lucide-react";
import { adminDeleteCampaign, adminMarketingData, adminSaveCampaign, adminSaveFollowup, type Campaign } from "@/lib/marketing.functions";
import { CAMPAIGN_KITS, FORMATS, SITE, utmLink } from "@/lib/marketing-campaigns";
import { META_PIXEL_ID, GOOGLE_TAG_ID } from "@/lib/site-config";
import { PROFILE_LABEL } from "@/lib/payments";

type Data = Awaited<ReturnType<typeof adminMarketingData>>;
const TABS = ["Resumen comercial", "Analítica digital", "Campañas", "Presupuesto y retorno", "Material publicitario", "Clientes potenciales", "Integraciones"] as const;
const cop = (n: number) => n.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const pct = (a: number, b: number) => (b > 0 ? `${((a / b) * 100).toFixed(1)} %` : "Sin datos disponibles");
const NONE = "Sin datos disponibles";
const PROG = (p: string | null) => (p && p in PROFILE_LABEL ? PROFILE_LABEL[p as keyof typeof PROFILE_LABEL] : p ?? "Sin programa");
const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" });

function Kpi({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return <div className="mk-kpi"><span>{label}</span><strong>{value === 0 ? "0" : value}</strong>{hint && <small>{hint}</small>}</div>;
}
function Bars({ rows, label }: { rows: { name: string; n: number }[]; label: string }) {
  if (!rows.length) return <p className="mk-empty">{NONE}</p>;
  const max = Math.max(...rows.map(r => r.n));
  return <ul className="mk-bars" aria-label={label}>{rows.slice(0, 10).map(r => <li key={r.name}><span>{r.name}</span><span className="mk-bar"><i style={{ width: `${(r.n / max) * 100}%` }} /></span><b>{r.n}</b></li>)}</ul>;
}
function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return <button type="button" className="mk-copy" onClick={() => void navigator.clipboard?.writeText(text).then(() => { setOk(true); setTimeout(() => setOk(false), 1500); })}><Copy aria-hidden="true" /> {ok ? "Copiado" : "Copiar"}</button>;
}

const emptyCampaign = (): Campaign => ({ program: "ingreso-docente", platform: "Facebook e Instagram", name: "", objective: "Ventas (compras en el sitio)", audience: "", daily_budget: 0, total_budget: 0, start_date: null, end_date: null, spend: 0, leads: 0, attributed_sales: 0, attributed_revenue: 0, status: "Borrador", notes: "" });

export function AdminMarketing() {
  const load = useServerFn(adminMarketingData);
  const save = useServerFn(adminSaveCampaign);
  const del = useServerFn(adminDeleteCampaign);
  const saveFu = useServerFn(adminSaveFollowup);
  const [tab, setTab] = useState<typeof TABS[number]>("Resumen comercial");
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Data | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [edit, setEdit] = useState<Campaign | null>(null);
  const [msg, setMsg] = useState("");
  const refresh = useCallback(async () => { setBusy(true); setErr(""); try { setData(await load({ data: { days } })); } catch (e) { setErr(e instanceof Error ? e.message : "No se pudieron cargar los datos."); } finally { setBusy(false); } }, [days, load]);
  useEffect(() => { void refresh(); }, [refresh]);

  const totals = useMemo(() => {
    const c = data?.campaigns ?? [];
    const spend = c.reduce((s, x) => s + Number(x.spend || 0), 0), leads = c.reduce((s, x) => s + Number(x.leads || 0), 0);
    const sales = c.reduce((s, x) => s + Number(x.attributed_sales || 0), 0), rev = c.reduce((s, x) => s + Number(x.attributed_revenue || 0), 0);
    const daily = c.filter(x => x.status === "Activa").reduce((s, x) => s + Number(x.daily_budget || 0), 0), total = c.reduce((s, x) => s + Number(x.total_budget || 0), 0);
    return { spend, leads, sales, rev, daily, total };
  }, [data]);

  async function submitCampaign() {
    if (!edit) return; setMsg("");
    try { await save({ data: { ...edit, id: edit.id || undefined, objective: edit.objective || null, audience: edit.audience || null, notes: edit.notes || null, start_date: edit.start_date || null, end_date: edit.end_date || null } as never }); setEdit(null); setMsg("Campaña guardada."); await refresh(); }
    catch (e) { setMsg(e instanceof Error ? e.message : "No se pudo guardar."); }
  }

  const e = data?.events, p = data?.payments;
  return <section className="mk" aria-labelledby="mk-title">
    <div className="mk-head">
      <h2 id="mk-title">Marketing, publicidad y ventas</h2>
      <label>Periodo <select value={days} onChange={ev => setDays(Number(ev.target.value))}><option value={7}>7 días</option><option value={30}>30 días</option><option value={90}>90 días</option><option value={365}>1 año</option></select></label>
      <button type="button" className="mk-btn" onClick={() => void refresh()} disabled={busy}><RefreshCw aria-hidden="true" /> {busy ? "Cargando…" : "Actualizar"}</button>
    </div>
    {err && <p role="alert" className="mk-alert">{err}</p>}
    {data && data.missing.length > 0 && <p className="mk-alert">Falta crear en Supabase: <strong>{data.missing.join(", ")}</strong>. Pega el archivo <code>supabase/migracion-2026-12-10-marketing.sql</code> en Supabase → SQL Editor y ejecútalo una vez. Mientras tanto, esas cifras aparecen como «{NONE}».</p>}
    <div className="mk-tabs" role="tablist">{TABS.map(t => <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>)}</div>

    {data && tab === "Resumen comercial" && <div className="mk-panel">
      <div className="mk-kpis">
        <Kpi label="Páginas vistas" value={e!.visits} hint="Medición propia, anónima" />
        <Kpi label="Clientes potenciales nuevos" value={data.newLeads} hint="Cuentas creadas en el periodo" />
        <Kpi label="Simulacros gratis" value={`${e!.trialStart} / ${e!.trialEnd}`} hint="Iniciados / terminados" />
        <Kpi label="Clics en comprar" value={e!.buyClicks} hint="Abren Wompi" />
        <Kpi label="Ventas aprobadas" value={p!.approved} hint="Pagos aprobados (Wompi)" />
        <Kpi label="Ingresos" value={p!.revenueTotal ? cop(p!.revenueTotal) : NONE} />
        <Kpi label="Conversión visita → venta" value={pct(p!.approved, e!.visits)} />
        <Kpi label="Compras abandonadas" value={Math.max(0, e!.buyClicks - p!.approved)} hint="Clics en comprar sin pago aprobado" />
      </div>
      <h3>Programas más consultados</h3><Bars rows={e!.programViews.map(r => ({ ...r, name: PROG(r.name) }))} label="Programas más consultados" />
      <h3>Ingresos por programa</h3>
      {p!.revenue.length ? <table className="mk-table"><thead><tr><th>Producto</th><th>Ventas</th><th>Ingresos</th></tr></thead><tbody>{p!.revenue.map(r => <tr key={r.product}><td>{r.product.replace("completo-", "")}</td><td>{r.n}</td><td>{cop(r.cop)}</td></tr>)}</tbody></table> : <p className="mk-empty">{NONE}</p>}
    </div>}

    {data && tab === "Analítica digital" && <div className="mk-panel">
      <div className="mk-kpis">
        <Kpi label="Páginas vistas" value={e!.visits} /><Kpi label="Clics en WhatsApp" value={e!.whatsapp} /><Kpi label="Registros" value={e!.signups} />
        <Kpi label="Pagos iniciados" value={e!.buyClicks} /><Kpi label="Pagos aprobados" value={p!.approved} /><Kpi label="Pagos rechazados" value={p!.declined} />
      </div>
      <div className="mk-grid2">
        <div><h3>Procedencia del tráfico</h3><Bars rows={e!.sources} label="Procedencia" /></div>
        <div><h3>Dispositivos</h3><Bars rows={e!.devices} label="Dispositivos" /></div>
        <div><h3>Campañas (UTM)</h3><Bars rows={e!.campaigns} label="Campañas" /></div>
        <div><h3>Clics en comprar por programa</h3><Bars rows={e!.buyByProgram.map(r => ({ ...r, name: PROG(r.name) }))} label="Clics por programa" /></div>
      </div>
      <h3>Páginas vistas por día</h3><Bars rows={e!.byDay.map(d => ({ name: d.day, n: d.n })).reverse()} label="Visitas por día" />
      <p className="mk-note">Visitantes únicos y datos demográficos: consúltalos en Google Analytics. Esta medición propia no usa cookies ni datos personales, por eso cuenta visitas, no personas.</p>
    </div>}

    {data && tab === "Campañas" && <div className="mk-panel">
      <p className="mk-note">Aquí registras tus campañas. EDUCALEX no activa publicidad ni gasta dinero: cada campaña se crea y se paga en Meta Ads o Google Ads.</p>
      <div className="mk-row"><button type="button" className="mk-btn mk-gold" onClick={() => setEdit(emptyCampaign())}>Nueva campaña</button>
        {CAMPAIGN_KITS.map(k => <button key={k.program} type="button" className="mk-btn" onClick={() => setEdit({ ...emptyCampaign(), program: k.program, name: `${k.name} · Meta · dic. 2026`, audience: k.audience, daily_budget: k.budget.daily, total_budget: k.budget.daily * k.budget.days, notes: `Enlace: ${utmLink(k, "facebook")}` })}>Desde kit: {k.name}</button>)}</div>
      {msg && <p role="status" className="mk-note">{msg}</p>}
      {edit && <form className="mk-form" onSubmit={ev => { ev.preventDefault(); void submitCampaign(); }}>
        <label>Nombre<input required value={edit.name} onChange={ev => setEdit({ ...edit, name: ev.target.value })} /></label>
        <label>Programa<select value={edit.program} onChange={ev => setEdit({ ...edit, program: ev.target.value })}>{CAMPAIGN_KITS.map(k => <option key={k.program} value={k.program}>{k.name}</option>)}</select></label>
        <label>Plataforma<select value={edit.platform} onChange={ev => setEdit({ ...edit, platform: ev.target.value })}>{["Facebook", "Instagram", "Facebook e Instagram", "Google Ads"].map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Estado<select value={edit.status} onChange={ev => setEdit({ ...edit, status: ev.target.value })}>{["Borrador", "Lista", "Activa", "Pausada", "Terminada"].map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Objetivo<input value={edit.objective ?? ""} onChange={ev => setEdit({ ...edit, objective: ev.target.value })} /></label>
        <label className="mk-wide">Público objetivo<textarea value={edit.audience ?? ""} onChange={ev => setEdit({ ...edit, audience: ev.target.value })} /></label>
        <label>Presupuesto diario (COP)<input type="number" min={0} value={edit.daily_budget} onChange={ev => setEdit({ ...edit, daily_budget: Number(ev.target.value) })} /></label>
        <label>Presupuesto total (COP)<input type="number" min={0} value={edit.total_budget} onChange={ev => setEdit({ ...edit, total_budget: Number(ev.target.value) })} /></label>
        <label>Inicio<input type="date" value={edit.start_date ?? ""} onChange={ev => setEdit({ ...edit, start_date: ev.target.value || null })} /></label>
        <label>Fin<input type="date" value={edit.end_date ?? ""} onChange={ev => setEdit({ ...edit, end_date: ev.target.value || null })} /></label>
        <label>Inversión realizada (COP)<input type="number" min={0} value={edit.spend} onChange={ev => setEdit({ ...edit, spend: Number(ev.target.value) })} /></label>
        <label>Clientes potenciales (según la plataforma)<input type="number" min={0} value={edit.leads} onChange={ev => setEdit({ ...edit, leads: Number(ev.target.value) })} /></label>
        <label>Ventas atribuidas<input type="number" min={0} value={edit.attributed_sales} onChange={ev => setEdit({ ...edit, attributed_sales: Number(ev.target.value) })} /></label>
        <label>Ingresos atribuidos (COP)<input type="number" min={0} value={edit.attributed_revenue} onChange={ev => setEdit({ ...edit, attributed_revenue: Number(ev.target.value) })} /></label>
        <label className="mk-wide">Notas<textarea value={edit.notes ?? ""} onChange={ev => setEdit({ ...edit, notes: ev.target.value })} /></label>
        <div className="mk-row mk-wide"><button type="submit" className="mk-btn mk-gold"><Save aria-hidden="true" /> Guardar</button><button type="button" className="mk-btn" onClick={() => setEdit(null)}>Cancelar</button></div>
      </form>}
      {data.campaigns.length ? <table className="mk-table"><thead><tr><th>Campaña</th><th>Plataforma</th><th>Programa</th><th>Estado</th><th>Diario</th><th>Total</th><th>Fechas</th><th></th></tr></thead><tbody>{data.campaigns.map(c => <tr key={c.id}><td>{c.name}</td><td>{c.platform}</td><td>{PROG(c.program)}</td><td>{c.status}</td><td>{cop(Number(c.daily_budget))}</td><td>{cop(Number(c.total_budget))}</td><td>{c.start_date ?? "—"} → {c.end_date ?? "—"}</td><td className="mk-actions"><button type="button" className="mk-btn" onClick={() => setEdit(c)}>Editar</button><button type="button" className="mk-btn" aria-label={`Borrar ${c.name}`} onClick={() => { if (confirm(`¿Borrar la campaña «${c.name}»? No se puede deshacer.`)) void del({ data: { id: c.id! } }).then(refresh); }}><Trash2 aria-hidden="true" /></button></td></tr>)}</tbody></table> : <p className="mk-empty">{data.missing.includes("marketing_campaigns") ? "Primero ejecuta la migración de marketing en Supabase." : "Aún no hay campañas registradas."}</p>}
    </div>}

    {data && tab === "Presupuesto y retorno" && <div className="mk-panel">
      <div className="mk-kpis">
        <Kpi label="Inversión diaria (activas)" value={totals.daily ? cop(totals.daily) : NONE} /><Kpi label="Presupuesto total" value={totals.total ? cop(totals.total) : NONE} />
        <Kpi label="Inversión realizada" value={totals.spend ? cop(totals.spend) : NONE} /><Kpi label="Costo por cliente potencial" value={totals.leads && totals.spend ? cop(totals.spend / totals.leads) : NONE} />
        <Kpi label="Costo de adquisición" value={totals.sales && totals.spend ? cop(totals.spend / totals.sales) : NONE} /><Kpi label="Ventas atribuidas" value={totals.sales || NONE} />
        <Kpi label="Retorno de la inversión (ROAS)" value={totals.spend && totals.rev ? `${(totals.rev / totals.spend).toFixed(2)} ×` : NONE} />
      </div>
      <p className="mk-note">Las cifras salen de lo que registras en cada campaña con los datos de Meta Ads y Google Ads. Las ventas reales del periodo (Wompi): <strong>{p!.approved}</strong> · {p!.revenueTotal ? cop(p!.revenueTotal) : NONE}.</p>
    </div>}

    {tab === "Material publicitario" && <div className="mk-panel">
      <p className="mk-note">Cuatro campañas listas. Copia los textos, descarga las imágenes y móntalas en Meta Ads o Google Ads. Ninguna se activa desde aquí.</p>
      {CAMPAIGN_KITS.map(k => <article key={k.program} className="mk-kit">
        <h3>{k.name} · {k.price} COP</h3>
        <div className="mk-imgs">{FORMATS.map(f => <figure key={f.size}><img src={`/marketing/${k.program}-${f.size}.jpg`} alt={`Pieza ${k.name} ${f.size}`} loading="lazy" /><figcaption>{f.size} · {f.use} <a href={`/marketing/${k.program}-${f.size}.jpg`} download><Download aria-hidden="true" /> Descargar</a></figcaption></figure>)}</div>
        <dl className="mk-dl">
          <dt>Título</dt><dd>{k.headline} <CopyBtn text={k.headline} /></dd>
          <dt>Texto principal</dt><dd>{k.primary} <CopyBtn text={k.primary} /></dd>
          <dt>Descripción</dt><dd>{k.description} <CopyBtn text={k.description} /></dd>
          <dt>Llamado a la acción</dt><dd>{k.cta}</dd>
          <dt>Público sugerido</dt><dd>{k.audience}</dd>
          <dt>Palabras clave (Google Ads)</dt><dd>{k.googleKeywords.join(" · ")} <CopyBtn text={k.googleKeywords.join("\n")} /></dd>
          <dt>Presupuesto sugerido</dt><dd>{cop(k.budget.daily)} al día por {k.budget.days} días (edítalo en «Campañas»)</dd>
          <dt>Enlaces con UTM</dt><dd className="mk-utm">{(["facebook", "instagram", "google"] as const).map(pl => <span key={pl}><code>{utmLink(k, pl)}</code> <CopyBtn text={utmLink(k, pl)} /></span>)}</dd>
        </dl>
        <h4>Guion de video (25–30 s)</h4>
        <table className="mk-table"><thead><tr><th>Tiempo</th><th>Escena</th><th>Voz</th></tr></thead><tbody>{k.script.map(s => <tr key={s.t}><td>{s.t}</td><td>{s.scene}</td><td>{s.voice}</td></tr>)}</tbody></table>
        <CopyBtn text={k.script.map(s => `${s.t} · ${s.scene}\nVoz: ${s.voice}`).join("\n\n")} />
      </article>)}
    </div>}

    {data && tab === "Clientes potenciales" && <div className="mk-panel">
      <p className="mk-note">Cuentas registradas en EDUCALEX. Escríbeles con fines comerciales solo si marcaste que autorizaron comunicaciones. Total: <strong>{data.leads.length}</strong>.</p>
      {data.leads.length ? <div className="mk-scroll"><table className="mk-table"><thead><tr><th>Correo</th><th>Registro</th><th>Programa de interés</th><th>Simulacros</th><th>Compra</th><th>Autorizó</th><th>Seguimiento</th><th>Notas</th><th></th></tr></thead><tbody>
        {data.leads.map(l => <LeadRow key={l.id} lead={l} onSave={async v => { await saveFu({ data: { user_id: l.id, ...v } }); }} />)}
      </tbody></table></div> : <p className="mk-empty">{NONE}</p>}
    </div>}

    {tab === "Integraciones" && <div className="mk-panel">
      <table className="mk-table"><thead><tr><th>Herramienta</th><th>Estado</th><th>Qué mide</th></tr></thead><tbody>
        <tr><td>Meta Pixel ({META_PIXEL_ID || "sin número"})</td><td className="ok">{META_PIXEL_ID ? "Conectado" : "Pendiente de configuración"}</td><td>PageView, CompleteRegistration (registro), Contact (WhatsApp), ViewContent (programa) e InitiateCheckout (clic en comprar). Solo tras «Aceptar» cookies.</td></tr>
        <tr><td>Google Ads ({GOOGLE_TAG_ID})</td><td className="ok">Conectado</td><td>Conversiones «Registro gratis» y «whatsapp»; además view_item y begin_checkout.</td></tr>
        <tr><td>Google Analytics 4</td><td className="ok">Conectado mediante la etiqueta de Google</td><td>Visitas, procedencia, dispositivos y visitantes únicos (en analytics.google.com, propiedad EDUCALEX).</td></tr>
        <tr><td>Compra aprobada en Meta y Google</td><td className="warn">No implementado</td><td>Por decisión de no tocar la página de resultado del pago. Las ventas reales se cuentan aquí desde los pagos aprobados de Wompi.</td></tr>
        <tr><td>Medición propia de EDUCALEX</td><td className={data?.missing.includes("marketing_events") ? "warn" : "ok"}>{data?.missing.includes("marketing_events") ? "Pendiente: ejecutar la migración" : "Conectado"}</td><td>Páginas vistas, procedencia (UTM), programas, simulacros, clics en comprar y WhatsApp, registros. Anónima.</td></tr>
        <tr><td>Google Tag Manager</td><td>No necesario</td><td>La etiqueta de Google y el píxel ya están instalados directamente.</td></tr>
      </tbody></table>
      <p className="mk-note">Enlace de la página: {SITE}. Para atribuir ventas a una campaña, usa siempre los enlaces con UTM del «Material publicitario».</p>
    </div>}
  </section>;
}

function LeadRow({ lead, onSave }: { lead: Data["leads"][number]; onSave: (v: { status: "Sin contactar" | "Contactado" | "Interesado" | "Compró" | "No interesado"; consent: boolean; notes: string | null }) => Promise<void> }) {
  const [status, setStatus] = useState(lead.status as "Sin contactar");
  const [consent, setConsent] = useState(lead.consent);
  const [notes, setNotes] = useState(lead.notes);
  const [state, setState] = useState("");
  return <tr>
    <td>{lead.email}</td><td>{fmtDate(lead.created_at)}</td><td>{PROG(lead.program)}</td><td>{lead.attempts}</td><td>{lead.products.length ? lead.products.map(x => x.replace("completo-", "")).join(", ") : "No"}</td>
    <td><input type="checkbox" aria-label={`Autorizó comunicaciones ${lead.email}`} checked={consent} onChange={e => setConsent(e.target.checked)} /></td>
    <td><select aria-label={`Seguimiento ${lead.email}`} value={status} onChange={e => setStatus(e.target.value as "Sin contactar")}>{["Sin contactar", "Contactado", "Interesado", "Compró", "No interesado"].map(x => <option key={x}>{x}</option>)}</select></td>
    <td><input aria-label={`Notas ${lead.email}`} value={notes} onChange={e => setNotes(e.target.value)} /></td>
    <td><button type="button" className="mk-btn" onClick={() => { setState("…"); void onSave({ status, consent, notes: notes || null }).then(() => setState("Guardado"), () => setState("Error")); }}><Save aria-hidden="true" /> {state || "Guardar"}</button></td>
  </tr>;
}
