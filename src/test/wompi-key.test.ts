import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// La llave privada de Wompi nunca debe aparecer en un mensaje de error (23 dic 2026).
describe("llave privada de Wompi", () => {
  const src = readFileSync("src/lib/payments.functions.ts", "utf8");
  it("valida el formato y no interpola la llave en los errores", () => {
    expect(src).toMatch(/\^prv_\(prod\|test\)_/);
    for (const m of src.matchAll(/throw new Error\(([^;]*)\);/g)) expect(m[1]).not.toMatch(/\$\{key\}/);
  });
});
