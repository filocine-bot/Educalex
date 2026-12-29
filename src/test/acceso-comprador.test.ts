import { expect, it } from "vitest";
import { readFileSync } from "node:fs";
it("el enlace para compradores: solo administradora, solo con compra activa y con la clave después de #", () => {
  const f = readFileSync("src/lib/devices.functions.ts", "utf8"); const s = f.slice(f.indexOf("adminBuyerAccess"));
  expect(s.indexOf("requireAdmin")).toBeGreaterThan(0);
  expect(s.indexOf("requireAdmin")).toBeLessThan(s.indexOf("findUserByEmail"));
  expect(s.indexOf("products.length === 0")).toBeLessThan(s.indexOf("generateLink"));
  expect(s).toContain("/acceso#token_hash=");
});
