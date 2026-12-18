// Registro de errores del navegador: se escriben en los registros del servidor (Vercel → Logs)
// para poder diagnosticar fallas que solo pasan en ciertos celulares. No guarda datos personales.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const logClientError = createServerFn({ method: "POST" })
  .inputValidator(input => z.object({ message: z.string().max(600), path: z.string().max(200), ua: z.string().max(300), kind: z.string().max(40) }).parse(input))
  .handler(async ({ data }) => {
    console.error(`[educalex-cliente] ${data.kind} · ${data.path} · ${data.message} · ${data.ua}`);
    return { ok: true };
  });
