// Protección de las preguntas pagadas: el navegador solo recibe el contenido gratis.
import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { buildPublicBank } from "@/lib/public-bank";

const BANNED = /from\s+["'](@\/lib\/(simulation-bank|simulation-bank-ampliacion|simulation-bank-ampliacion-2|game-engine|exam-components|simulation-scoring|public-bank)|@\/lib\/bank-v3[^"']*|\.\/(simulation-bank|game-engine|exam-components|simulation-scoring))["']/;
// Archivos que sí pueden usar el banco completo: corren solo en el servidor o en la generación.
const SERVER_OK = new Set(["src/lib/simulation-bank.ts", "src/lib/simulation-bank-ampliacion.ts", "src/lib/simulation-bank-ampliacion-2.ts", "src/lib/game-engine.ts", "src/lib/exam-components.ts", "src/lib/simulation-scoring.ts", "src/lib/public-bank.ts"]);

function files(dir: string): string[] {
  return readdirSync(dir).flatMap(f => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : /\.(ts|tsx)$/.test(f) ? [p] : []; });
}

describe("preguntas pagadas", () => {
  it("el archivo público está al día (scripts/generate-public-bank.ts)", () => {
    const committed = JSON.parse(readFileSync("src/lib/public-bank.generated.json", "utf8"));
    expect(committed).toEqual(JSON.parse(JSON.stringify(buildPublicBank())));
  });

  it("el archivo público solo trae las 10 de la prueba gratis y el bloque 1 de cada área", () => {
    const pub = buildPublicBank();
    for (const t of Object.values(pub.trial)) expect(t.basic.length).toBeLessThanOrEqual(10);
    for (const a of Object.values(pub.areaFree)) for (const qs of Object.values(a)) expect(qs.length).toBeLessThanOrEqual(10);
  });

  it("ningún archivo del navegador importa el banco completo", () => {
    const offenders = [...files("src/components"), ...files("src/routes"), ...files("src/lib")]
      .filter(f => !SERVER_OK.has(f) && !f.includes("/bank-v3/") && !f.endsWith(".server.ts"))
      .filter(f => {
        const src = readFileSync(f, "utf8");
        // En los *.functions.ts el banco solo se carga dentro del servidor con import() dinámico.
        return src.split("\n").some(l => /^import\s+(?!type\b)/.test(l) && BANNED.test(l));
      });
    expect(offenders).toEqual([]);
  });
});
