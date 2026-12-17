// SOLO SERVIDOR Y PRUEBAS: usa el banco completo. El navegador usa scoring-rules.ts.
import { bankForVersion } from "@/lib/simulation-bank";
import { scorePractice, type PracticeResult } from "@/lib/scoring-rules";
export * from "@/lib/scoring-rules";

export function resultScore(result: PracticeResult) {
  return scorePractice(bankForVersion(result.profile, result.version).questions, result.answers);
}