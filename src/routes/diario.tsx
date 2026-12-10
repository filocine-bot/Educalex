import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, ExternalLink, Link2, Play, Share2 } from "lucide-react";
import { ModulePage } from "@/components/module-page";
import { BuyNowButton } from "@/components/commercial-pay";
import { pageHead } from "@/lib/educalex-content";
import { pages } from "@/lib/educalex-sitemap";
import { DIARIO_CATEGORIES, DIARIO_POSTS, type DiarioPost } from "@/lib/diario";
import { FacebookIcon, WhatsappIcon } from "@/components/brand-icons";

const page = pages["/diario"];
const PROGRAM_PAGE = { "ingreso-docente": "/concursos/ingreso-docente", "ascenso-reubicacion": "/concursos/ascenso-reubicacion", rector: "/concursos/rector", coordinador: "/concursos/coordinador" } as const;
const PROGRAM_NAME = { "ingreso-docente": "Ingreso docente", "ascenso-reubicacion": "Ascenso y reubicación", rector: "Rector", coordinador: "Coordinador" } as const;
const SITE = "https://www.educalex.co";

export const Route = createFileRoute("/diario")({ head: () => pageHead(page.title, page.description), component: Diario });

function Share({ post }: { post: DiarioPost }) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE}/diario#${post.id}`;
  const text = `${post.title} · Diario EDUCALEX`;
  return <div className="dx-share" aria-label="Compartir">
    <Share2 aria-hidden="true" />
    <a href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label="Compartir por WhatsApp"><WhatsappIcon /></a>
    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Compartir en Facebook"><FacebookIcon /></a>
    <button type="button" onClick={() => { void navigator.clipboard?.writeText(url).then(() => setCopied(true)); }} aria-label="Copiar enlace (para Instagram)"><Link2 aria-hidden="true" /></button>
    {copied && <span role="status">Enlace copiado</span>}
  </div>;
}

function Diario() {
  const [cat, setCat] = useState<string>("Todas");
  const used = DIARIO_CATEGORIES.filter(c => DIARIO_POSTS.some(p => p.category === c));
  const list = cat === "Todas" ? DIARIO_POSTS : DIARIO_POSTS.filter(p => p.category === cat);
  return <ModulePage path="/diario" showItems={false}>
    <div className="dx">
      <p className="dx-lead">Actualidad educativa y normativa, siempre con su fuente oficial. Cada publicación te lleva a la preparación relacionada.</p>
      <div className="dx-cats" role="group" aria-label="Categorías">
        {["Todas", ...used].map(c => <button key={c} type="button" aria-pressed={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="dx-list">{list.map(p => <article key={p.id} id={p.id} className="dx-post">
        <p className="dx-meta"><span className="dx-cat">{p.category}</span><span>{p.type}</span><span><CalendarDays aria-hidden="true" /> {p.date}</span></p>
        <h2>{p.title}</h2>
        <p className="dx-sum">{p.summary}</p>
        <ul>{p.body.map(b => <li key={b}>{b}</li>)}</ul>
        <p className="dx-src">Fuente oficial: <a href={p.source.url} target="_blank" rel="noopener noreferrer">{p.source.name} <ExternalLink aria-hidden="true" /></a></p>
        <div className="dx-cta">
          <p>{p.cta}</p>
          <div className="dx-cta-btns">
            <Link to={PROGRAM_PAGE[p.program]} search={{ empezar: 1 }} className="h2-btn cm-try"><Play aria-hidden="true" /> Probar gratis</Link>
            <Link to={PROGRAM_PAGE[p.program]} className="h2-btn h2-btn-light">Conocer el programa · {PROGRAM_NAME[p.program]}</Link>
            <BuyNowButton profile={p.program} className="h2-btn h2-btn-gold" />
          </div>
        </div>
        <Share post={p} />
      </article>)}</div>
      <p className="dx-note">EDUCALEX es una plataforma independiente. No publica convocatorias ni novedades normativas sin verificarlas en la fuente oficial.</p>
    </div>
  </ModulePage>;
}
