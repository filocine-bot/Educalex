import { expect, it } from "vitest";
import { expiredLink } from "@/components/access-link-help";
it("reconoce un enlace de acceso usado o vencido", () => {
  expect(expiredLink("#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired")).toBe(true);
  expect(expiredLink("", "?error=access_denied")).toBe(true);
  for (const h of ["", "#perfil-tabs", "#matematicas", "#access_token=x&type=magiclink", "#abrir=rector--1"]) expect(expiredLink(h)).toBe(false);
});
