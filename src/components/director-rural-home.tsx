import { Play } from "lucide-react";
import { PracticeGame } from "@/components/practice-game";
import { ProfileTopPay } from "@/components/prep-configurator";
import { ProfilePayButton } from "@/components/direct-pay";
import { TrialBanner } from "@/components/folder-tile";
import { CompetencyMap } from "@/components/competency-map";
import { ClearAnswers } from "@/components/clear-answers";
import { ProfileTabs } from "@/components/profile-tabs";
import { useMyPremium } from "@/components/premium-purchase";
import { DR_NOTE } from "@/lib/director-rural-groups";

/**
 * Perfil de Director rural (pedido por Enadis, 29 dic 2026): página y prueba gratis propias.
 * Botón de pago y resumen propios; lo que se cobra es la MISMA compra de rector («completo-rector»): mismo producto y precio.
 */
export function DirectorRuralHome() {
  const { level } = useMyPremium();
  const owned = level("rector") >= 3;
  const folders = (onTrial: () => void) => <section className="comp-locks is-explorer" aria-label="Lo que incluye tu preparación">
    <CompetencyMap profile="rector" cargo="director-rural" owned={owned} to="/simulacros/director-rural" actions={<><button type="button" className="h2-btn folder-try" onClick={onTrial}><Play aria-hidden="true" /> Prueba gratis</button><ProfilePayButton profile="rector" cargo="director-rural" className="h2-btn h2-btn-gold" /></>} middle={owned ? null : <TrialBanner onStart={onTrial} text="Con explicación y norma en cada respuesta. Sin crear cuenta." />} />
  </section>;
  return <>
    <ProfileTabs folders={folders} trial={(auto, k) => <PracticeGame key={k} profile="rector" bank="director-rural" autoStart={auto} trialOnly />} />
    <ProfileTopPay profile="rector" cargo="director-rural" name="Director rural" note={DR_NOTE} />
    <ClearAnswers profile="rector" cargo="director-rural" />
  </>;
}
