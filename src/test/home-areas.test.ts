// La tarjeta del inicio anuncia el mismo número de pruebas por área que muestra el perfil.
import { expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { AREA_TESTS } from "@/lib/exam-components";
it("el inicio anuncia el número real de pruebas por área", () => {
  const home = readFileSync("src/routes/index.tsx", "utf8");
  for (const p of ["ingreso-docente", "ascenso-reubicacion"] as const) expect(home).toContain(`"${AREA_TESTS[p].length} pruebas por área disciplinar"`);
});
