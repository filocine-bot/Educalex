import { useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { FolderOpen, Play } from "lucide-react";

type Extra = { id: string; label: string; icon: ReactNode; content: (startTrial: () => void) => ReactNode };
/**
 * Pestañas de un perfil. Abre en «Competencias», para explorar lo que incluye antes de probar o pagar;
 * con «Probar gratis» (?empezar=1) abre en la prueba.
 */
export function ProfileTabs({ folders, trial, extra = [] }: { folders: (startTrial: () => void) => ReactNode; trial: (autoStart: boolean, key: number) => ReactNode; extra?: Extra[] }) {
  const search = useRouterState({ select: s => s.location.searchStr });
  const [tab, setTab] = useState("carpetas");
  const [auto, setAuto] = useState(false);
  const [round, setRound] = useState(0);
  useEffect(() => { if (/[?&]empezar=1/.test(search)) { setTab("prueba"); setAuto(true); setRound(r => r + 1); } }, [search]);
  const toTabs = () => requestAnimationFrame(() => document.getElementById("perfil-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  const show = (t: string) => { if (t === "prueba") setAuto(false); setTab(t); toTabs(); };
  const startTrial = () => { setAuto(true); setRound(r => r + 1); setTab("prueba"); toTabs(); };
  const btn = (id: string, label: string, icon: ReactNode) => <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? "active" : ""} onClick={() => show(id)}>{icon} {label}</button>;
  return <>
    <div id="perfil-tabs" className="prof-tabs" role="tablist" aria-label="Contenido del perfil">
      {btn("carpetas", "Competencias", <FolderOpen aria-hidden="true" />)}
      {btn("prueba", "Prueba gratis", <Play aria-hidden="true" />)}
      {extra.map(e => btn(e.id, e.label, e.icon))}
    </div>
    <div role="tabpanel">
      {tab === "carpetas" ? folders(startTrial) : tab === "prueba" ? <section className="trial-game" aria-label="Prueba gratis">{trial(auto, round)}</section> : extra.find(e => e.id === tab)?.content(startTrial)}
    </div>
  </>;
}
