// Las tarjetas del inicio anuncian el mismo número de áreas que muestra cada perfil.
import { expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { AREA_TESTS } from "@/lib/exam-components";
it("el inicio anuncia el número real de áreas en ingreso y en ascenso", () => {
  const home = readFileSync("src/routes/index.tsx", "utf8").split("\n");
  for (const p of ["ingreso-docente", "ascenso-reubicacion"] as const) {
    const card = home.find(l => l.includes(`{ profile: "${p}"`))!;
    // Orientación escolar es una prueba específica del cargo, no un área disciplinar: se nombra aparte.
    expect(AREA_TESTS[p].some(a => a.id === "orientador")).toBe(true);
    expect(card).toContain(`"${AREA_TESTS[p].filter(a => a.id !== "orientador").length} áreas y orientación escolar: elige la tuya"`);
  }
});
