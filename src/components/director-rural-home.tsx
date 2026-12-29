import { ArrowRight, Clock3, Play, type LucideIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PracticeGame } from "@/components/practice-game";
import { ProfileTopPay } from "@/components/prep-configurator";
import { ProfilePayButton } from "@/components/direct-pay";
import { FolderTile, TrialBanner, type FolderInfo } from "@/components/folder-tile";
import { ProfileTabs } from "@/components/profile-tabs";
import { useMyPremium } from "@/components/premium-purchase";
import { DR_GROUPS, DR_NOTE, drGroupOf } from "@/lib/director-rural-groups";
import { areaOutlineOf, carpetasOf, publicBank } from "@/lib/public-bank-data";

/**
 * Perfil de Director rural (pedido por Enadis, 29 dic 2026): página y prueba gratis propias.
 * Botón de pago y resumen propios; lo que se cobra es la MISMA compra de rector («completo-rector»): mismo producto y precio.
 */
export function DirectorRuralHome() {
  const { level } = useMyPremium();
  const owned = level("rector") >= 3;
  const dr = areaOutlineOf("rector").find(c => c.id === "director-rural");
  const carpetas = dr ? carpetasOf(dr) ?? [] : [];
  const pool = publicBank.trial["director-rural"]!.basic;
  const folders = (onTrial: () => void) => {
    const actions = <><button type="button" className="h2-btn folder-try" onClick={onTrial}><Play aria-hidden="true" /> Prueba gratis</button><ProfilePayButton profile="rector" cargo="director-rural" className="h2-btn h2-btn-gold" /></>;
    const tile = (folder: FolderInfo, icon: LucideIcon, tone: string) => <FolderTile key={folder.id} folder={folder} title={folder.title.replace(/^Psicotécnica · /, "")} icon={icon} tone={tone} owned={owned} to="/simulacros/director-rural" pool={pool} actions={actions} />;
    return <section className="comp-locks is-explorer" aria-labelledby="dr-locks-title">
      {!owned && <TrialBanner onStart={onTrial} text="Con explicación y norma en cada respuesta. Sin crear cuenta." />}
      <h2 id="dr-locks-title">{owned ? "Tu preparación completa de director rural" : "Lo que incluye tu preparación de director rural"}</h2>
      <p><strong>{carpetas.reduce((n, c) => n + c.count, 0)} preguntas en {carpetas.length} carpetas.</strong> {owned ? "Toca una para practicar." : "Toca una carpeta para ver qué trae."}</p>
      {DR_GROUPS.map((g, i) => <div key={g.label}><h3 className="exam-group">{g.label}</h3><div className="exam-grid">{carpetas.filter(c => drGroupOf(c) === i).map(c => tile(c, g.icon, "areas"))}</div></div>)}
      <h3 className="exam-group">Prueba completa</h3>
      <div className="exam-grid">{tile({ id: "timed", title: "Simulacro con tiempo", count: 40, blocks: [{ id: "t", label: "", count: 40 }] }, Clock3, "timed")}</div>
      {owned && <Link to="/simulacros/director-rural" className="h2-btn h2-btn-gold comp-locks-go">Ir a mi simulacro <ArrowRight aria-hidden="true" /></Link>}
    </section>;
  };
  return <>
    <ProfileTabs folders={folders} trial={(auto, k) => <PracticeGame key={k} profile="rector" bank="director-rural" autoStart={auto} trialOnly />} />
    <ProfileTopPay profile="rector" cargo="director-rural" name="Director rural" note={DR_NOTE} />
  </>;
}
