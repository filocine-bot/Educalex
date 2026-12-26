import { describe, expect, it, vi } from "vitest";
import { educatiaAccess } from "@/lib/educatia-access.server";

const req = (auth?: string) => new Request("https://www.educalex.co/api/docente-ia", { headers: auth ? { authorization: auth } : {} });
const lookup = (o: { id?: string | null; products?: string[]; admin?: boolean }) => () => ({
  userId: async () => (o.id === undefined ? "u1" : o.id), products: async () => o.products ?? [], isAdmin: async () => o.admin ?? false,
});

describe("EducatIA: la IA solo para quien pagó", () => {
  it("sin sesión o con un token mal formado no abre ni consulta la base", async () => {
    const make = vi.fn(lookup({ products: ["completo-rector"] }));
    expect(await educatiaAccess(req(), make)).toEqual({ allowed: false, reason: "login" });
    expect(await educatiaAccess(req("Bearer x"), make)).toEqual({ allowed: false, reason: "login" });
    expect(make).not.toHaveBeenCalled();
  });
  it("con una sesión no válida no abre", async () => {
    expect(await educatiaAccess(req("Bearer a.b.c"), lookup({ id: null, products: ["completo-rector"] }))).toEqual({ allowed: false, reason: "login" });
  });
  it("con cuenta gratuita no abre", async () => {
    expect(await educatiaAccess(req("Bearer a.b.c"), lookup({}))).toEqual({ allowed: false, reason: "pay" });
  });
  it("abre con cualquier perfil pagado, también los planes anteriores", async () => {
    for (const p of ["completo-ingreso-docente", "completo-rector", "premium-rector", "intermedio-coordinador"])
      expect(await educatiaAccess(req("Bearer a.b.c"), lookup({ products: [p] }))).toEqual({ allowed: true, userId: "u1" });
  });
  it("abre a las administradoras", async () => {
    expect((await educatiaAccess(req("Bearer a.b.c"), lookup({ admin: true }))).allowed).toBe(true);
  });
  it("si la comprobación falla, no gasta créditos", async () => {
    const broken = () => ({ userId: async () => "u1", products: async () => { throw new Error("sin conexión"); }, isAdmin: async () => true });
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await educatiaAccess(req("Bearer a.b.c"), broken)).toEqual({ allowed: false, reason: "unavailable" });
  });
});
