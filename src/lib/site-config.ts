// Ajustes que se cambian sin tocar el diseño.

/**
 * Video de presentación (YouTube). Deja "" mientras no exista: la sección no se muestra.
 * Para activarlo, pega aquí solo el identificador del video, por ejemplo "dQw4w9WgXcQ"
 * (lo que va después de "watch?v=" o de "youtu.be/").
 */
export const PRESENTATION_VIDEO_ID = "";

/**
 * Píxel de Meta. Deja "" mientras no lo vayas a usar.
 * Para activarlo, pega aquí el número del píxel (o configúralo en Vercel como VITE_META_PIXEL_ID).
 * El código del píxel ya está preparado en src/components/meta-pixel.tsx y solo se carga
 * si la persona acepta las cookies de medición.
 */
export const META_PIXEL_ID = "1467692281567527";

/**
 * Etiqueta de Google (Google Analytics 4 o Google Ads).
 * Deja "" mientras no la vayas a usar: no se carga nada.
 * Para activarla, pega aquí el identificador entre las comillas, por ejemplo "G-XXXXXXXXXX" (Analytics 4)
 * o "AW-XXXXXXXXXX" (Google Ads).
 * El código de la etiqueta está en src/components/google-tag.tsx.
 */
export const GOOGLE_TAG_ID = "AW-18607729826";

/**
 * Solo si usas una etiqueta de Google Ads (AW-…): pega aquí la «etiqueta de conversión»
 * que Google Ads te da para cada acción (la parte que va después de la barra, en AW-123/abcDEF).
 * Con una etiqueta de Analytics (G-…) déjalas vacías y marca los eventos como «eventos clave» en Analytics.
 */
export const GOOGLE_ADS_CONVERSION_LABELS = { registro: "DAgwCOKVrsMdEKLZ7ahF", whatsapp: "LKTLCOiVrsMdEKLZ7ahF" };
