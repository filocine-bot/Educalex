import { describe, expect, it } from "vitest";
import { priceOf } from "@/components/commercial-pay";
import { getProduct, purchasable } from "@/lib/payments";

/** La vitrina del inicio debe mostrar exactamente los precios que cobra Wompi (configuración de productos). */
describe("vitrina de precios del inicio", () => {
  const esperado = { "ingreso-docente": 59900, "ascenso-reubicacion": 59900, rector: 79900, coordinador: 79900 } as const;
  for (const [perfil, valor] of Object.entries(esperado)) {
    it(`${perfil}: ${valor} COP y producto comprable`, () => {
      const p = getProduct(`completo-${perfil}`);
      expect(p && purchasable(p)).toBe(true);
      expect(p!.priceCOP).toBe(valor);
      expect(priceOf(perfil as keyof typeof esperado)?.replace(/\D/g, "")).toBe(String(valor));
    });
  }
});
