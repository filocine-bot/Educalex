import { HowItWorks } from "@/components/how-it-works";
import { HomeTour } from "@/components/home-tour";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookMarked, Bot, ChartNoAxesCombined, CheckCircle2, ClipboardCheck, Compass, FileText, GraduationCap, Library, Mail, Play, Scale, School, Settings, ShieldCheck, Trophy, Users, Video } from "lucide-react";
import { pageHead } from "@/lib/educalex-content";
import fotoIngreso from "@/assets/perfil-ingreso-docente.webp";
import fotoAscenso from "@/assets/perfil-ascenso-reubicacion.webp";
import fotoCoordinador from "@/assets/perfil-coordinador.webp";
import fotoRector from "@/assets/perfil-rector.webp";
import fotoRural from "@/assets/perfil-director-rural.webp";
import robot from "@/assets/educalex-robot.webp";
import { FounderSpotlight } from "@/components/founder-card";
import { AreaSelect } from "@/components/area-picker";
import { ShareQr } from "@/components/share-qr";
import { BuyNowButton, priceOf } from "@/components/commercial-pay";
import heroFoto from "@/assets/educalex-hero-docentes.webp";
import { CreditCard, Gift, Landmark, Lock, Smartphone, MessageCircle } from "lucide-react";
import { whatsappGeneralHref } from "@/components/whatsapp-launcher";
import { SOCIAL } from "@/lib/social";

export const Route = createFileRoute("/")({ head: () => pageHead("Preparación para el concurso docente 2026 en Colombia", "Simulacros tipo ICFES por niveles, normas verificadas en fuentes oficiales y cursos para docentes, coordinadores y rectores. Concurso CNSC, ascenso y reubicación. Empieza gratis."), component: Index });


const programs = [
  { profile: "ingreso-docente", icon: Trophy, tone: "blue", photo: fotoIngreso, alt: "Docente con su cuaderno, sonriendo", name: "Ingreso a la carrera docente", pitch: "¡Prepárate para alcanzar tu nombramiento docente!", items: ["Lectura crítica, razonamiento y competencias blandas", "Pedagógica: enseñar, evaluar e incluir", "14 áreas y orientación escolar: elige la tuya", "Simulacro con tiempo (40 preguntas)"], to: "/concursos/ingreso-docente" },
  { profile: "ascenso-reubicacion", icon: ChartNoAxesCombined, tone: "green", photo: fotoAscenso, alt: "Docente con su maletín frente a la institución educativa", name: "Ascenso y reubicación salarial", pitch: "¡Tu experiencia merece nuevas oportunidades de crecimiento profesional!", items: ["Práctica pedagógica y evaluación formativa", "Reflexión docente e inclusión", "14 áreas y orientación escolar: elige la tuya", "Simulacro con tiempo (40 preguntas)"], to: "/concursos/ascenso-reubicacion" },
  { profile: "rector", icon: Users, tone: "navy", photo: fotoRector, alt: "Rector con su carpeta frente a la institución, junto a la bandera de Colombia", name: "Concurso para rector", sub: "Para aspirantes a rector", pitch: "¡Prepárate para liderar y transformar instituciones educativas!", items: ["Componentes comunes de la prueba", "Gestión directiva", "Gestión administrativa y financiera", "Gestión académica y convivencia"], to: "/concursos/rector" },
  { profile: "rector", id: "director-rural", icon: School, tone: "rural", photo: fotoRural, alt: "Director rural sonriente en su escuela, junto a la bandera de Colombia", name: "Concurso para director rural", sub: "Para aspirantes a director rural", pitch: "¡Lidera la escuela que tu vereda necesita!", items: ["400 preguntas de director rural", "Gestión de sedes y aula multigrado", "Comunidad y convivencia", "Incluye también la preparación de rector"], to: "/concursos/director-rural" },
  { profile: "coordinador", icon: Settings, tone: "red", photo: fotoCoordinador, alt: "Coordinadora con los brazos cruzados frente al colegio", name: "Concurso para coordinador", sub: "Para aspirantes a coordinador", pitch: "¡Convierte tu experiencia pedagógica en liderazgo institucional!", items: ["Componentes comunes de la prueba", "Gestión académica y directiva", "Acompañamiento e inclusión", "Convivencia y mediación"], to: "/concursos/coordinador" },
] as const;

const ejes = [
  { icon: Scale, text: "Legislación y normatividad educativa colombiana" },
  { icon: GraduationCap, text: "Competencias pedagógicas" },
  { icon: FileText, text: "Gestión académica y administrativa" },
  { icon: Users, text: "Liderazgo y gestión institucional" },
  { icon: Compass, text: "Análisis de situaciones y casos educativos" },
  { icon: ClipboardCheck, text: "Simulacros y evaluación del desempeño" },
] as const;

const sections = [
  { icon: GraduationCap, title: "Escuela de Formación Docente", text: "Cursos de autoestudio: inclusión, convivencia, evaluación, STEAM y más.", to: "/formacion", tone: "blue" },
  { icon: FileText, title: "Guía 34 y Plan de Mejoramiento", text: "Autoevaluación institucional, diseño y seguimiento del PMI.", to: "/formacion/guia-34-pmi", tone: "gold" },
  { icon: Scale, title: "Legislación educativa", text: "Normas con infografía y enlace a la fuente oficial.", to: "/biblioteca/legislacion", tone: "red" },
  { icon: BookMarked, title: "Guías del MEN", text: "Guías y orientaciones del Ministerio de Educación Nacional.", to: "/biblioteca/guias-men", tone: "green" },
  { icon: Library, title: "Bibliografía y recursos", text: "Políticas, lineamientos y documentos de consulta.", to: "/biblioteca/recursos", tone: "purple" },
  { icon: Video, title: "Videos educativos", text: "Videos oficiales del MEN por temática, con Lengua de Señas Colombiana.", to: "/biblioteca/videos", tone: "teal" },
  { icon: ClipboardCheck, title: "Simulacros", text: "Prueba gratis, simulacro por componentes y simulacro con tiempo.", to: "/simulacros", tone: "navy" },
] as const;

const topics = ["Ley 115 de 1994", "Decreto 1278", "Ley 1620 y convivencia", "PIAR e inclusión", "Guía 34 y PMI", "Evaluación y SIEE"];

function Index() {
  return <div className="home2">
    <section className="vb-banner" aria-labelledby="vb-title">
      <img className="vb-photo" src={heroFoto} alt="Docentes colombianos frente a una institución educativa" width={1920} height={768} fetchPriority="high" />
      <div className="site-container vb-inner">
        <h1 id="vb-title"><span>Prepárate con</span> <strong>EDUCA<em>LEX</em></strong></h1>
        <p className="vb-brush">Conquista tu meta profesional</p>
        <p className="vb-text">Programas de formación y simulacros para docentes, coordinadores y rectores de Colombia.</p>
        <div className="vb-tour"><HomeTour /></div>
      </div>
      <svg className="vb-swoosh" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 80 C 420 20, 900 20, 1440 0 L1440 80 Z" fill="#102B50" /><path d="M0 70 C 420 12, 900 10, 1440 -8" stroke="#FFC928" strokeWidth="10" fill="none" /></svg>
    </section>

    <section id="perfiles" className="cm-vitrina" aria-labelledby="vt-title">
      <span id="programas" className="cm-anchor" aria-hidden="true" />
      <div className="site-container">
        <h2 id="vt-title" className="vt-title"><span aria-hidden="true" className="vt-line" />Programas y precios<span aria-hidden="true" className="vt-line" /></h2>
        <p className="vt-sub"><span className="vt-sub-extra">¡Prepárate para alcanzar tu próxima meta profesional! </span>Selecciona tu perfil, toca su tarjeta y explora las competencias que se evalúan.</p>
        <div className="vt-grid">{programs.map(p => <article key={p.to} id={`prog-${"id" in p ? p.id : p.profile}`} className={`vt-card vt-${p.tone}`}>
          <div className="vt-band"><p.icon aria-hidden="true" /><h3><Link to={p.to} hash="perfil-tabs" className="vt-link">{p.name}</Link>{"sub" in p && p.sub ? <small className="vt-sub">{p.sub}</small> : null}</h3></div>
          <div className="vt-photo"><img src={p.photo} alt={p.alt} width={320} height={320} decoding="async" /></div>
          <div className="vt-body">
            <ul className="vt-list">{p.items.map(i => <li key={i}><CheckCircle2 aria-hidden="true" /> {i}</li>)}</ul>
            {(p.profile === "ingreso-docente" || p.profile === "ascenso-reubicacion") && <AreaSelect profile={p.profile} to={p.to} />}
            <p className="vt-price"><strong>{priceOf(p.profile)}</strong> <span>COP</span></p>
            <p className="vt-mode">Un solo pago · sin suscripción</p>
            <BuyNowButton profile={p.profile} cargo={"id" in p ? "director-rural" : undefined} label="Comprar ahora" showPrice={false} className="vt-buy" />
            <Link to={p.to} search={{ empezar: 1 }} className="vt-try"><Play aria-hidden="true" /> PROBAR GRATIS</Link>
            <Link to={p.to} hash="perfil-tabs" className="vt-more">Explorar qué se evalúa</Link>
          </div>
        </article>)}</div>
        <div className="vt-trustbar">
          <span className="vt-tb"><ShieldCheck aria-hidden="true" /> Pago seguro con <b>Wompi</b> <small>Bancolombia</small></span>
          <span className="vt-tb vt-methods"><b>Tarjetas</b><b>Nequi</b><b>PSE</b></span>
          <span className="vt-tb"><ShieldCheck aria-hidden="true" /> Acceso inmediato: llega a tu correo</span>
          <span className="vt-tb"><CheckCircle2 aria-hidden="true" /> Tu acceso no vence</span>
          <span className="vt-tb"><GraduationCap aria-hidden="true" /> Creado por la PhD Enadis Vargas, doctora en Ciencias de la Educación</span>
        </div>
        <div className="vt-free">
          <Gift aria-hidden="true" className="vt-gift" />
          <p className="vt-free-title">¿Quieres probar primero?<br /><strong>Accede a la prueba gratuita</strong></p>
          <ul><li><CheckCircle2 aria-hidden="true" /> 10 preguntas tipo concurso</li><li><CheckCircle2 aria-hidden="true" /> Explicación y norma en cada respuesta</li><li><CheckCircle2 aria-hidden="true" /> Tu resultado y temas por reforzar, sin crear cuenta</li></ul>
          <Link to="/simulacros" className="vt-free-btn">Probar gratis <ArrowRight aria-hidden="true" /></Link>
        </div>
        <p className="vt-help">¿Dudas antes de comprar? <a href={whatsappGeneralHref()} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /> Asesoría por WhatsApp</a></p>
      </div>
    </section>

    <section className="cm-why" aria-labelledby="cm-why-title">
      <div className="site-container h2-section">
        <h2 id="cm-why-title">¿Por qué elegir EDUCALEX?</h2>
        <ul className="cm-why-grid">
          <li><Compass aria-hidden="true" /><strong>Casos situacionales contextualizados</strong><span>Situaciones escolares reales de distintas regiones de Colombia.</span></li>
          <li><MessageCircle aria-hidden="true" /><strong>Retroalimentación pedagógica argumentada</strong><span>Cada respuesta explica por qué es correcta o no.</span></li>
          <li><Scale aria-hidden="true" /><strong>Fundamentación normativa colombiana</strong><span>La norma que respalda cada respuesta, explicada en contexto.</span></li>
          <li><Users aria-hidden="true" /><strong>Preparación especializada por perfil</strong><span>Ingreso, ascenso, rector, director rural y coordinador, cada uno con sus componentes.</span></li>
          <li><ClipboardCheck aria-hidden="true" /><strong>Simulacros con tiempo</strong><span>40 preguntas cronometradas para practicar bajo presión.</span></li>
          <li><CreditCard aria-hidden="true" /><strong>Pago único sin suscripciones</strong><span>Un solo pago y tu acceso no tiene fecha de vencimiento.</span></li>
        </ul>
      </div>
    </section>

    <section className="cm-pay" aria-labelledby="cm-pay-title">
      <div className="site-container h2-section">
        <h2 id="cm-pay-title">Invierte en tu futuro profesional con tranquilidad</h2>
        <ul className="cm-methods" aria-label="Medios de pago habilitados">
          <li><Lock aria-hidden="true" /> Wompi (Grupo Bancolombia)</li>
          <li><Smartphone aria-hidden="true" /> Nequi</li>
          <li><Landmark aria-hidden="true" /> PSE</li>
          <li><CreditCard aria-hidden="true" /> Tarjetas débito y crédito</li>
        </ul>
        <ol className="cm-steps">
          <li><span>1</span><strong>Selecciona tu programa</strong></li>
          <li><span>2</span><strong>Realiza el pago seguro</strong></li>
          <li><span>3</span><strong>Recibe la confirmación</strong></li>
          <li><span>4</span><strong>Accede a tu preparación</strong></li>
        </ol>
        <div className="cm-faq">
          <details><summary>¿Cuándo se activa mi acceso?</summary><p>Apenas se aprueba el pago. Te llega al correo un enlace que activa tu preparación, sin contraseña.</p></details>
          <details><summary>¿El pago es único? ¿El acceso vence?</summary><p>Es un solo pago, sin suscripción ni renovación automática. Tu acceso no tiene fecha de vencimiento: queda asociado a tu cuenta mientras EDUCALEX preste el servicio.</p></details>
          <details><summary>¿Cuántas veces puedo presentar cada bloque?</summary><p>Cada bloque pagado se puede presentar hasta 3 veces. Repasar tus errores no gasta intentos. Tu cuenta funciona en hasta 3 dispositivos.</p></details>
          <details><summary>¿Y si el pago se aprueba y no me llega el acceso?</summary><p>Escríbenos por WhatsApp al 301 874 7379 o a educalexcolombia@gmail.com con la referencia del pago y lo resolvemos.</p></details>
          <details><summary>¿Puedo retractarme de la compra?</summary><p>Sí, dentro de los 5 días hábiles siguientes al pago (Ley 1480 de 2011). Consulta los <Link to="/terminos">Términos y condiciones</Link>.</p></details>
        </div>
        <div className="cm-pay-cta"><a href="#programas" className="h2-btn h2-btn-gold cm-btn-xl"><CreditCard aria-hidden="true" /> SELECCIONA TU PROGRAMA Y COMPRA AHORA</a></div>
        <p className="cm-indep">EDUCALEX es una plataforma independiente de preparación educativa. No pertenece al MEN, a la CNSC ni al ICFES, y no garantiza la aprobación de concursos.</p>
      </div>
    </section>

    <HowItWorks />


    <section className="site-container h2-section h2-ejes" aria-labelledby="h2-ejes-title">
      <h2 id="h2-ejes-title">Prepárate con conocimiento, estrategia y práctica</h2>
      <ul>{ejes.map(e => <li key={e.text}><span><e.icon aria-hidden="true" /></span>{e.text}</li>)}</ul>
    </section>

    <section className="h2-ia" aria-labelledby="h2-ia-title">
      <div className="site-container h2-ia-inner">
        <div className="h2-ia-robot"><img src={robot} width={400} height={400} loading="lazy" alt="EducatIA, robot asistente de EDUCALEX con birrete" /></div>
        <div className="h2-ia-body">
          <p className="h2-eyebrow h2-eyebrow-gold">EducatIA · con voz</p>
          <h2 id="h2-ia-title">Tu asistente inteligente para la educación</h2>
          <p className="h2-ia-text">Consulta, aprende y resuelve tus dudas sobre legislación educativa, pedagogía, normativa y desarrollo institucional con el acompañamiento de EducatIA.</p>
          <ul className="h2-ia-benefits"><li><CheckCircle2 aria-hidden="true" /> Pregunta escribiendo o con tu voz</li><li><CheckCircle2 aria-hidden="true" /> Escucha la respuesta en voz alta</li><li><CheckCircle2 aria-hidden="true" /> Responde con la biblioteca de fuentes verificadas</li></ul>
          <ul className="h2-ia-topics" aria-label="Temas que puedes consultar">{topics.map(t => <li key={t}>{t}</li>)}</ul>
          <Link to="/docente-ia" className="h2-btn h2-btn-gold">Pregúntale a EducatIA <ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section className="site-container h2-section" aria-labelledby="h2-sec-title">
      <h2 id="h2-sec-title">Todo para tu desarrollo profesional</h2>
      <p className="h2-lead">Formación, normas y recursos verificados, en un solo lugar.</p>
      <div className="h2-tiles">{sections.map(s => <Link key={s.title} to={s.to} className={`h2-tile h2-tile-${s.tone}`}>
        <span className="h2-tile-icon"><s.icon aria-hidden="true" /></span>
        <span className="h2-tile-text"><strong>{s.title}</strong><span>{s.text}</span></span>
        <ArrowRight aria-hidden="true" className="h2-tile-arrow" />
      </Link>)}</div>
    </section>

    <FounderSpotlight />

    <section id="contacto" className="h2-band" aria-labelledby="h2-contact-title">
      <div className="site-container h2-section h2-contact">
        <div className="h2-contact-text">
          <h2 id="h2-contact-title">Contacto institucional</h2>
          <p className="h2-lead">EDUCALEX · San Pelayo, Córdoba. Te respondemos por WhatsApp y correo.</p>
          <div className="h2-contact-links">
            <a href={whatsappGeneralHref()} target="_blank" rel="noopener noreferrer" className="h2-btn h2-btn-wa">WhatsApp EDUCALEX +57 301 874 7379</a>
            <a href="mailto:educalexcolombia@gmail.com" className="h2-btn h2-btn-light"><Mail aria-hidden="true" /> educalexcolombia@gmail.com</a>
            <a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer" className="h2-btn h2-btn-light">Instagram {SOCIAL.instagram.handle}</a>
            <a href={SOCIAL.facebook.url} target="_blank" rel="noopener noreferrer" className="h2-btn h2-btn-light">Facebook {SOCIAL.facebook.handle}</a>
            <Link to="/contacto" className="h2-btn h2-btn-light"><ShieldCheck aria-hidden="true" /> Formulario de contacto</Link>
          </div>
        </div>
        <ShareQr />
      </div>
    </section>
  </div>;
}
