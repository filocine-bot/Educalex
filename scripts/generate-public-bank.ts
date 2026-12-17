// Genera src/lib/public-bank.generated.json (solo contenido gratis y conteos). Se ejecuta en cada build.
import { writeFileSync } from "node:fs";
import { buildPublicBank } from "../src/lib/public-bank";
writeFileSync(new URL("../src/lib/public-bank.generated.json", import.meta.url), JSON.stringify(buildPublicBank()) + "\n");
console.log("public-bank.generated.json listo");
