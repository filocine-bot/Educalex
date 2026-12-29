import { describe, expect, it } from "vitest";
import { cleanTitle, stagesOf, WHAT } from "@/lib/competency-info";
import { areaCarpetas, areaOutlineOf, carpetasOf, outlineOf } from "@/lib/public-bank-data";
describe("infografía de competencias", () => {
  for (const p of ["ingreso-docente", "ascenso-reubicacion"] as const) for (const a of areaOutlineOf(p))
    it(`${p} · ${a.title}: muestra todas sus competencias, con descripción y lo propio primero`, () => {
      const st = stagesOf(p, { area: a }), ids = st.flatMap(s => s.items.map(i => i.id));
      expect(new Set(ids).size).toBe(ids.length);
      for (const c of areaCarpetas(a)) expect(ids, c.title).toContain(c.id);
      for (const c of outlineOf(p).filter(x => x.group !== "areas")) expect(ids, c.title).toContain(c.id);
      expect(st[0]!.tone).toBe("own");
      for (const i of st.flatMap(s => s.items)) expect(WHAT[i.title] ?? WHAT[cleanTitle(i.title)], i.title).toBeTruthy();
    });
  for (const [p, cargo] of [["rector", undefined], ["rector", "director-rural"], ["coordinador", undefined]] as const)
    it(`${cargo ?? p}: 400 preguntas en 17 competencias descritas`, () => {
      const items = stagesOf(p, { cargo }).flatMap(s => s.items);
      expect(items).toHaveLength(17);
      expect(items.reduce((n, i) => n + i.count, 0)).toBe(400);
      for (const i of items) expect(WHAT[i.title] ?? WHAT[cleanTitle(i.title)], i.title).toBeTruthy();
      expect(carpetasOf(outlineOf("rector").find(c => c.id === "director-rural")!)).toHaveLength(17);
    });
});
