import { Fold } from "@/components/fold";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, FlaskConical, Languages, Globe2, Bot, Calculator, ChartNoAxesCombined, CheckCircle2, Clock3, Compass, FolderOpen, GraduationCap, HeartHandshake, LayoutList, Lock, PenLine, Play, Scale, Settings, Sparkles, Trophy, Users, type LucideIcon } from "lucide-react";
import { ProfilePayButton, useDirectPay } from "@/components/direct-pay";
import { PracticeGame } from "@/components/practice-game";
import { AreaFolders, CargoFolders } from "@/components/area-folders";
import { ProfileTour } from "@/components/profile-tour";
import { ProfileStructure } from "@/components/profile-structure";
import { AREA_GROUP_LABEL, GROUP_LABEL, areaGroupLabel } from "@/lib/exam-labels";
import { areaOutlineOf, carpetasOf, outlineOf, publicBank } from "@/lib/public-bank-data";
import { BlockQuiz } from "@/components/exam-board";
import { useMyPremium } from "@/components/premium-purchase";
import { dilemmas } from "@/lib/dilemmas";
import { getProduct, PROFILE_LABEL } from "@/lib/payments";
import { CONCURSO_NAME } from "@/lib/profile-names";
import type { PracticeQuestion, SimulationProfile } from "@/lib/simulation-bank";

const cop = (n: number) => n.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

export const PROFILE_CARDS = [
  { profile: "ingreso-docente", title: "Ingreso a la Carrera Docente", icon: Trophy, tone: "blue", sim: "/simulacros/ingreso-docente" },
  { profile: "ascenso-reubicacion", title: "Ascenso y Reubicación Salarial", icon: ChartNoAxesCombined, tone: "green", sim: "/simulacros/ascenso-reubicacion" },
  { profile: "rector", title: "Concurso para Rector", icon: Users, tone: "gold", sim: "/simulacros/rector" },
  { profile: "coordinador", title: "Concurso para Coordinador", icon: Settings, tone: "red", sim: "/simulacros/coordinador" },
] as const;
type Card = (typeof PROFILE_CARDS)[number];
const SIM_PATH: Record<SimulationProfile, "/simulacros/ingreso-docente" | "/simulacros/ascenso-reubicacion" | "/simulacros/coordinador" | "/simulacros/rector"> = { "ingreso-docente": "/simulacros/ingreso-docente", "ascenso-reubicacion": "/simulacros/ascenso-reubicacion", coordinador: "/simulacros/coordinador", rector: "/simulacros/rector" };
const priceOf = (p: SimulationProfile) => getProduct(`completo-${p}`)?.priceCOP ?? 0;

/**
 * «Arma tu preparación»: 1) perfil, 2) cómo empezar (gratis o acceso completo) y una barra con el total
 * y un botón que lleva al simulacro gratis o abre Wompi. Con `profile` fijo se omite el paso 1.
 */
export function PrepConfigurator({ profile: fixed, title }: { profile?: SimulationProfile; title?: string }) {
  const [profile, setProfile] = useState<SimulationProfile>(fixed ?? "ingreso-docente");
  const [mode, setMode] = useState<"gratis" | "completo">("completo");
  const { level } = useMyPremium();
  const { pay, busy, error } = useDirectPay();
  const navigate = useNavigate();
  const card = PROFILE_CARDS.find(c => c.profile === profile) as Card;
  const owned = level(profile) >= 3;
  const total = mode === "gratis" || owned ? 0 : priceOf(profile);
  const step = fixed ? 1 : 2;

  function go() {
    if (mode === "gratis" || owned) { void navigate({ to: card.sim }); return; }
    void pay(`completo-${profile}`, card.sim);
  }

  return <div className="cfg">
    {title && <p className="cfg-title"><Sparkles aria-hidden="true" /> {title}</p>}
    {!fixed && <fieldset className="cfg-group">
      <legend className="cfg-step"><span>1</span> Elige tu perfil</legend>
      <div className="cfg-profiles">{PROFILE_CARDS.map(c => <label key={c.profile} className={`cfg-profile hx-tone-${c.tone} ${profile === c.profile ? "is-on" : ""}`}>
        <input type="radio" name="cfg-profile" value={c.profile} checked={profile === c.profile} onChange={() => setProfile(c.profile)} />
        <span className="cfg-profile-icon"><c.icon aria-hidden="true" /></span>
        <span className="cfg-profile-name">{c.title}</span>
        <span className="cfg-profile-price">{level(c.profile) >= 3 ? "Ya es tuyo" : cop(priceOf(c.profile))}</span>
      </label>)}</div>
    </fieldset>}
    <fieldset className="cfg-group">
      <legend className="cfg-step"><span>{step}</span> ¿Cómo quieres empezar?</legend>
      <div className="cfg-modes">
        <label className={`cfg-mode ${mode === "gratis" ? "is-on" : ""}`}>
          <input type="radio" name={`cfg-mode-${fixed ?? "home"}`} value="gratis" checked={mode === "gratis"} onChange={() => setMode("gratis")} />
          <strong>Prueba gratis</strong><span>10 preguntas del nivel Básico, sin tarjeta</span><em>$0</em>
        </label>
        <label className={`cfg-mode ${mode === "completo" ? "is-on" : ""}`}>
          <input type="radio" name={`cfg-mode-${fixed ?? "home"}`} value="completo" checked={mode === "completo"} onChange={() => setMode("completo")} />
          <strong>Acceso completo</strong><span>Simulacro por componentes y con tiempo</span><em>{owned ? "Ya es tuyo" : cop(priceOf(profile))}</em>
        </label>
      </div>
    </fieldset>
    {fixed && <ul className="cfg-includes">
      <li><CheckCircle2 aria-hidden="true" /> Explicación y norma en cada respuesta</li>
      <li><CheckCircle2 aria-hidden="true" /> Pago único con Wompi, sin suscripción</li>
    </ul>}
    <button type="button" className="cfg-total" onClick={go} disabled={busy !== null}>
      <span className="cfg-total-amount"><small>Tu preparación · {PROFILE_LABEL[profile]}</small><strong>{total ? cop(total) : "Gratis"}</strong></span>
      <span className="cfg-total-cta">{busy ? "Abriendo Wompi…" : mode === "gratis" || owned ? "Empezar ahora" : "Quiero empezar mi preparación"} <ArrowRight aria-hidden="true" /></span>
    </button>
    {error && <p role="alert" className="text-destructive">{error}</p>}
  </div>;
}

/** Herramientas gratuitas de cada perfil (antes estaban en la portada). */
export function FreeTools({ profile }: { profile: SimulationProfile }) {
  const card = PROFILE_CARDS.find(c => c.profile === profile) as Card;
  const tools = [
    { to: card.sim, icon: Play, tag: "10 preguntas", title: "Simulacro nivel Básico", text: "Mide tu punto de partida con preguntas tipo ICFES.", tone: "blue" },
    { to: "/formacion/ruta-atencion-integral", icon: Scale, tag: "6 casos", title: "Ruta de Atención Integral", text: "Clasifica situaciones tipo I, II y III.", tone: "red" },
    { to: "/formacion/dilemas-educativos", icon: Compass, tag: `${dilemmas.length} dilemas`, title: "Dilemas educativos", text: "Decide y mira las consecuencias de cada opción.", tone: "green" },
    { to: "/docente-ia", icon: Bot, tag: "Con voz", title: "Pregúntale a EducatIA", text: "Resuelve dudas de normas y pedagogía.", tone: "gold" },
  ];
  return <section className="hx-try free-tools" aria-labelledby="free-tools-title">
    <div className="hx-section-head"><Sparkles className="text-gold" aria-hidden="true" /><div><h2 id="free-tools-title">Empieza hoy, sin pagar</h2><p>Herramientas interactivas abiertas para este perfil.</p></div></div>
    <div className="hx-try-grid">{tools.map(t => <Link key={t.title} to={t.to} className={`hx-try-item hx-tone-${t.tone}`}><span className="hx-try-icon"><t.icon aria-hidden="true" /></span><span className="hx-try-tag">{t.tag}</span><strong>{t.title}</strong><span>{t.text}</span><span className="hx-try-go">Empezar <ArrowRight aria-hidden="true" /></span></Link>)}</div>
  </section>;
}

/** Página de perfil: pestañas «Prueba gratis» y «Estructura de la prueba»; al final, las competencias con candado y el pago. */
export function ProfileHome({ profile }: { profile: SimulationProfile }) {
  const [tab, setTab] = useState<"prueba" | "estructura" | "areas">("prueba");
  const hasAreas = areaOutlineOf(profile).length > 0;
  const show = (t: "prueba" | "estructura" | "areas") => { setTab(t); requestAnimationFrame(() => document.getElementById("perfil-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  return <>
    <ProfileTour profile={profile} />
    <div id="perfil-tabs" className="prof-tabs" role="tablist" aria-label="Contenido del perfil">
      <button type="button" role="tab" aria-selected={tab === "prueba"} className={tab === "prueba" ? "active" : ""} onClick={() => show("prueba")}><Play aria-hidden="true" /> Prueba gratis</button>
      <button type="button" role="tab" aria-selected={tab === "estructura"} className={tab === "estructura" ? "active" : ""} onClick={() => show("estructura")}><LayoutList aria-hidden="true" /> Estructura de la prueba</button>
      {hasAreas && <button type="button" role="tab" aria-selected={tab === "areas"} className={tab === "areas" ? "active" : ""} onClick={() => show("areas")}><Calculator aria-hidden="true" /> {profile === "rector" ? "Director rural" : "Pruebas por área"}</button>}
    </div>
    <div role="tabpanel">
      {tab === "areas" ? <AreaTests profile={profile} /> : tab === "prueba"
        ? <section className="trial-game" aria-label="Prueba gratis"><PracticeGame profile={profile} trialOnly /></section>
        : <><ProfileStructure profile={profile} /><button type="button" className="h2-btn h2-btn-gold pst-back" onClick={() => show("prueba")}><Play aria-hidden="true" /> Iniciar prueba gratis</button></>}
    </div>
    {/* Primero se prueba gratis; después la invitación a la preparación completa (orden del embudo, dic. 2026). */}
    <ProfileTopPay profile={profile} />
    <CompetencyLocks profile={profile} />
    <Fold title="Ejemplos de práctica"><section className="trial-examples" aria-labelledby="trial-ex-title">
      <h2 id="trial-ex-title">Ejemplos de práctica</h2>
      <div className="trial-ex-grid">
        <Link to="/formacion/ruta-atencion-integral" className="trial-ex"><span><Scale aria-hidden="true" /></span><strong>Ruta de Atención Integral</strong><small>Clasifica situaciones tipo I, II y III con casos escolares.</small></Link>
        <Link to="/formacion/dilemas-educativos" className="trial-ex"><span><Compass aria-hidden="true" /></span><strong>Dilemas educativos</strong><small>{dilemmas.length} casos: decide y mira las consecuencias de cada opción.</small></Link>
      </div>
    </section></Fold>
  </>;
}

/**
 * Pago visible desde el primer pantallazo del perfil: un recuadro arriba de las pestañas y, en el celular,
 * una barra fija abajo cuando ese recuadro sale de la vista. Usa el mismo ProfilePayButton (mismo producto,
 * mismo Wompi y misma vuelta al simulacro); no cambia nada del cobro. Si la persona ya pagó, no aparece.
 */
export function ProfileTopPay({ profile, name, note }: { profile: SimulationProfile; name?: string; note?: string }) {
  const { level } = useMyPremium();
  const ref = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);
  const product = getProduct(`completo-${profile}`);
  const owned = level(profile) >= 3;
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => { if (e) setAway(!e.isIntersecting && e.boundingClientRect.top < 0); });
    io.observe(el);
    return () => io.disconnect();
  }, [owned]);
  if (owned || !product) return null;
  return <>
    <div ref={ref} className="prof-toppay" role="region" aria-label="Preparación completa">
      <p><strong>Preparación completa · {name ?? CONCURSO_NAME[profile]}</strong><span>{note ?? "Todos los componentes, pruebas por bloques y simulacro con tiempo. Pago único; el acceso llega a tu correo."}</span></p>
      <ProfilePayButton profile={profile} className="h2-btn h2-btn-gold" />
    </div>
    <div className={`prof-stickypay${away ? " is-on" : ""}`} aria-hidden={!away}>
      <span><strong>Preparación completa</strong><small>Pago único</small></span>
      <ProfilePayButton profile={profile} className="h2-btn h2-btn-gold" />
    </div>
  </>;
}

const TILE_ICON: Record<string, LucideIcon> = { matematicas: Calculator, sociales: Globe2, lengua: BookOpen, naturales: FlaskConical, ingles: Languages, lectura: BookOpen, cuantitativo: Calculator, blandas: Users, psicotecnica: HeartHandshake, ensenar: GraduationCap, evaluar: PenLine, incluir: HeartHandshake, convivencia: Scale, academica: GraduationCap, acompanamiento: HeartHandshake, directiva: Users, administrativa: Calculator, comunitaria: HeartHandshake, practica: GraduationCap, reflexion: PenLine, carrera: Scale };

/** Competencias que evalúa la preparación completa: con candado hasta pagar; con el pago, enlazan al simulacro. */
function CompetencyLocks({ profile }: { profile: SimulationProfile }) {
  const { level } = useMyPremium();
  const owned = level(profile) >= 3;
  const comps = outlineOf(profile);
  const labels = GROUP_LABEL[profile];
  const groups = [
    { label: labels.comunes, items: comps.filter(c => c.group === "comunes") },
    { label: labels.propio, items: comps.filter(c => c.group === "pedagogicas") },
    { label: areaGroupLabel(profile), items: comps.filter(c => c.group === "areas") },
  ].filter(g => g.items.length > 0);
  const tile = (key: string, Icon: LucideIcon, title: string, sub: string, tone: string) => {
    const inner = <><Icon aria-hidden="true" /><strong>{title}</strong><small>{sub}</small>{!owned && <Lock className="exam-lock" aria-label="Se habilita con el pago" />}</>;
    return owned
      ? <Link key={key} to={SIM_PATH[profile]} className={`exam-tile tone-${tone}`}>{inner}</Link>
      : <div key={key} className={`exam-tile tone-${tone} is-locked`}>{inner}</div>;
  };
  return <section className="comp-locks" aria-labelledby="comp-locks-title">
    <h2 id="comp-locks-title">{owned ? "Tu preparación completa" : "Pasa al siguiente nivel: competencias que se evaluarán"}</h2>
    <p>{owned ? "Elige un componente y practica en bloques cortos." : "Organizadas en bloques cortos de práctica. Se habilitan cuando pagas."}</p>
    {profile === "rector" ? (() => {
      const dr = comps.find(c => c.id === "director-rural"); const drc = dr ? carpetasOf(dr) ?? [] : [];
      const own = comps.filter(c => c.group !== "areas");
      return <CargoFolders cargos={[
        { id: "rector", title: "Rector", count: own.reduce((n, c) => n + c.count, 0), carpetas: own.reduce((n, c) => n + (carpetasOf(c)?.length ?? 1), 0), content: <>    {groups.filter(g => g.label !== areaGroupLabel(profile)).map(g => <div key={g.label}>
      <h3 className="exam-group">{g.label}</h3>
      <div className="exam-grid">{g.items.filter(c => !carpetasOf(c)).map(c => { const n = c.blocks.length; return tile(c.id, TILE_ICON[c.id] ?? BookOpen, c.title, `${c.count} preguntas · ${n} ${n === 1 ? "bloque" : "bloques"}`, c.group); })}</div>
      <AreaFolders kind={g.items.some(c => c.group === "areas") ? "area" : "componente"} areas={g.items} renderCarpeta={(c, a) => { const n = c.blocks.length; return tile(c.id, TILE_ICON[c.id] ?? BookOpen, c.title, `${c.count} preguntas · ${n} ${n === 1 ? "bloque" : "bloques"}`, a.group); }} />
    </div>)}</> },
        ...(dr ? [{ id: "director-rural", title: "Director rural", count: drc.reduce((n, c) => n + c.count, 0), carpetas: drc.length, content: <><h4 className="exam-group">Carpetas de Director rural · {drc.reduce((n, c) => n + c.count, 0)} preguntas</h4><div className="exam-grid">{drc.map(c => { const n = c.blocks.length; return tile(c.id, TILE_ICON[c.id] ?? BookOpen, c.title, `${c.count} preguntas · ${n} ${n === 1 ? "bloque" : "bloques"}`, "areas"); })}</div></> }] : []),
      ]} />;
    })() : groups.map(g => <div key={g.label}>
      <h3 className="exam-group">{g.label}</h3>
      <div className="exam-grid">{g.items.filter(c => !carpetasOf(c)).map(c => { const n = c.blocks.length; return tile(c.id, TILE_ICON[c.id] ?? BookOpen, c.title, `${c.count} preguntas · ${n} ${n === 1 ? "bloque" : "bloques"}`, c.group); })}</div>
      <AreaFolders kind={g.items.some(c => c.group === "areas") ? "area" : "componente"} areas={g.items} renderCarpeta={(c, a) => { const n = c.blocks.length; return tile(c.id, TILE_ICON[c.id] ?? BookOpen, c.title, `${c.count} preguntas · ${n} ${n === 1 ? "bloque" : "bloques"}`, a.group); }} />
    </div>)}
    <h3 className="exam-group">Prueba completa</h3>
    <div className="exam-grid">{tile("timed", Clock3, "Simulacro con tiempo", "40 preguntas cronometradas, estilo examen", "timed")}</div>
    {owned
      ? <Link to={SIM_PATH[profile]} className="h2-btn h2-btn-gold comp-locks-go">Ir a mi simulacro <ArrowRight aria-hidden="true" /></Link>
      : <div className="trial-paybar comp-locks-pay"><p><strong>Preparación completa · {cop(priceOf(profile))}</strong><span>Pago único. Al pagar te llega al correo el enlace que activa tu simulacro.</span></p><ProfilePayButton profile={profile} className="h2-btn h2-btn-gold" /></div>}
  </section>;
}

/** Pruebas por área: una pestaña por área lista; al pulsarla se abre el primer bloque (gratis). Los demás bloques van con la preparación completa. */
function AreaTests({ profile }: { profile: SimulationProfile }) {
  // Solo el bloque 1 de cada área (gratis) llega al navegador.
  const areas = areaOutlineOf(profile);
  const [sel, setSel] = useState(areas[0]!.id);
  const [round, setRound] = useState(0);
  const [review, setReview] = useState<PracticeQuestion[] | null>(null);
  const { level } = useMyPremium();
  const owned = level(profile) >= 3;
  const area = areas.find(a => a.id === sel) ?? areas[0]!;
  const blocks = area.blocks;
  const free = publicBank.areaFree[profile]?.[area.id] ?? [];
  const rest = area.count - free.length;
  // Carpetas con nombre (docente orientador, 19 dic 2026): los bloques «Carpeta · bloque N» se agrupan para mostrar cuántas preguntas tiene cada una.
  const carpetas = blocks.filter(b => / · bloque \d+$/.test(b.label)).reduce<{ name: string; count: number }[]>((acc, b) => {
    const name = b.label.replace(/^Bloque \d+: /, "").replace(/ · bloque \d+$/, ""); const hit = acc.find(c => c.name === name);
    if (hit) hit.count += b.count; else acc.push({ name, count: b.count });
    return acc;
  }, []);
  const restart = () => { setReview(null); setRound(r => r + 1); };
  const open = (id: string) => { setSel(id); restart(); };
  return <section className="area-tests" aria-label="Pruebas por área">
    {profile === "rector" ? <p className="areas-included"><strong>Director rural:</strong> carpeta del cargo dentro de la preparación de rector, con 10 preguntas gratis y 400 más en la preparación completa.</p> : <p className="areas-included"><strong>Áreas incluidas:</strong> {areas.map(a => a.title).join(", ")}. Si tu área no aparece, todavía no está incluida en esta preparación: <a href="https://wa.me/573018747379" target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> antes de comprar.</p>}
    <div className="area-tabs" role="tablist" aria-label="Áreas disciplinares">
      {areas.map(a => <button key={a.id} type="button" role="tab" aria-selected={a.id === sel} className={a.id === sel ? "active" : ""} onClick={() => open(a.id)}>{a.title}</button>)}
    </div>
    <p className="area-note"><strong>{area.title}:</strong> {area.count} preguntas en {blocks.length} bloques. {free.length < (blocks[0]?.count ?? 0) ? `Las primeras ${free.length} preguntas del bloque 1 son gratis.` : "El bloque 1 es gratis."} Referencia: {area.basis}{profile === "ingreso-docente" ? ", mientras el ICFES publica los ejes 2026" : ""}.</p>
    <BlockQuiz key={`${sel}-${round}-${review ? "r" : "n"}`} title={`${area.title} · ${free.length < (blocks[0]?.count ?? 0) ? `Bloque 1, primeras ${free.length} (gratis)` : "Bloque 1 (gratis)"}`} questions={review ?? free} review={!!review} halves={area.id === "director-rural"}
      onFinish={() => {}} onReview={wrong => setReview(wrong)} onRepeat={restart} onExit={restart} />
    {rest > 0 && <div className={`area-more${owned ? " is-owned" : ""}`}>
      {owned ? <FolderOpen aria-hidden="true" /> : <Lock aria-hidden="true" />}<p><strong>{owned ? `${rest} preguntas más de ${area.title}: ya son tuyas` : `${rest} preguntas más de ${area.title}`}</strong><span>{owned ? "Están abiertas en tu preparación: toca «Continuar» para practicarlas." : "Se habilitan con la preparación completa, junto con las demás competencias."}</span></p>
      {carpetas.length > 1 && <ul className="area-carpetas">{carpetas.map(c => <li key={c.name}><span>{c.name}</span><strong>{c.count}</strong></li>)}</ul>}
      {owned && <Link to={SIM_PATH[profile]} className="h2-btn h2-btn-gold">Continuar <ArrowRight aria-hidden="true" /></Link>}
    </div>}
  </section>;
}
