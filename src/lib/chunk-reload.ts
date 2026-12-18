// Recarga automática cuando el navegador tiene guardada una versión vieja del sitio.
// Pasa sobre todo en el navegador interno de WhatsApp/Instagram en iPhone: después de una
// publicación, la página vieja pide archivos que ya no existen y la carga falla.
// Se recarga UNA sola vez por pestaña (bandera en sessionStorage, con respaldo en la dirección).

const FLAG = "edx-recarga-version";
const PARAM = "_r";

/** ¿El error es de carga de un módulo o archivo del sitio? */
export function isChunkLoadError(error: unknown): boolean {
  const text = error instanceof Error ? `${error.name} ${error.message}` : String(error ?? "");
  return /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|ChunkLoadError|Loading chunk [\w-]+ failed|Unable to preload CSS|preloadError/i.test(text);
}

function alreadyReloaded(): boolean {
  try { if (sessionStorage.getItem(FLAG)) return true; } catch { /* almacenamiento bloqueado */ }
  try { return new URL(window.location.href).searchParams.has(PARAM); } catch { return false; }
}

/** Recarga la página una sola vez. Devuelve true si va a recargar. */
export function reloadOnce(): boolean {
  if (typeof window === "undefined" || alreadyReloaded()) return false;
  let stored = false;
  try { sessionStorage.setItem(FLAG, String(Date.now())); stored = true; } catch { /* sin almacenamiento */ }
  try {
    if (stored) window.location.reload();
    else { const u = new URL(window.location.href); u.searchParams.set(PARAM, "1"); window.location.replace(u.toString()); }
    return true;
  } catch { return false; }
}

let installed = false;
/** Escucha los fallos de carga de módulos (Vite) y los errores no atrapados de importación. */
export function installChunkReload() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  try {
    window.addEventListener("vite:preloadError", (event) => { if (reloadOnce()) event.preventDefault(); });
    window.addEventListener("unhandledrejection", (event) => { if (isChunkLoadError(event.reason)) reloadOnce(); });
    // Si la página cargó bien, se limpia la bandera pasado un rato para permitir una recarga en una futura publicación.
    window.setTimeout(() => { try { sessionStorage.removeItem(FLAG); } catch { /* */ } }, 30_000);
  } catch { /* navegador muy limitado: no se instala */ }
}
