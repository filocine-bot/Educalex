// Recarga única ante archivos viejos (navegador interno de WhatsApp tras una publicación).
import { beforeEach, describe, expect, it, vi } from "vitest";
import { isChunkLoadError, reloadOnce } from "@/lib/chunk-reload";

describe("recarga ante versión vieja", () => {
  beforeEach(() => { sessionStorage.clear(); });
  it("reconoce los errores de carga de módulos de Chrome, Safari y Firefox", () => {
    expect(isChunkLoadError(new TypeError("Failed to fetch dynamically imported module: https://educalex.co/assets/x.js"))).toBe(true);
    expect(isChunkLoadError(new TypeError("Importing a module script failed."))).toBe(true);
    expect(isChunkLoadError(new Error("error loading dynamically imported module"))).toBe(true);
    expect(isChunkLoadError(new Error("ChunkLoadError: Loading chunk 12 failed"))).toBe(true);
    expect(isChunkLoadError(new Error("Cannot read properties of undefined"))).toBe(false);
  });
  it("recarga una sola vez por pestaña", () => {
    const reload = vi.fn();
    Object.defineProperty(window, "location", { value: { ...window.location, href: "https://www.educalex.co/", reload, replace: vi.fn() }, writable: true });
    expect(reloadOnce()).toBe(true);
    expect(reloadOnce()).toBe(false);
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
