import { AccessLinkHelp } from "@/components/access-link-help";
import { PurchaseActivation } from "@/components/purchase-activation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { SiteHeader, SiteFooter } from "@/components/site-shell";
import { HomeLauncher } from "@/components/home-launcher";
import { MetaPixel } from "@/components/meta-pixel";
import { GoogleTag } from "@/components/google-tag";
import { WhatsappLauncher } from "@/components/whatsapp-launcher";
import { AccountProvider } from "@/components/account-session";
import { PracticeSessionProvider } from "@/components/practice-session";
import { RecoveryNavigation } from '@/components/recovery-navigation';
import { EducatiaLauncher } from '@/components/educatia-launcher';
import { Button } from '@/components/ui/button';
import { installChunkReload, isChunkLoadError, reloadOnce } from "@/lib/chunk-reload";
import { logClientError } from "@/lib/client-errors.functions";
import { SafeBoundary } from "@/components/safe-boundary";
import { ContentProtection } from '@/components/content-protection';
import { PurchaseSummaryHost } from "@/components/purchase-summary";
import { useEffect as useEffectRoot } from "react";

if (typeof window !== "undefined") installChunkReload();

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <RecoveryNavigation />
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o cambió de dirección.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  // Detalle técnico visible para diagnosticar fallas en celulares (por ejemplo iPhone) que no se pueden reproducir aquí.
  const detail = (() => {
    try {
      const e = error as Error | undefined;
      const ua = typeof navigator !== "undefined" ? navigator.userAgent : "servidor";
      const where = typeof location !== "undefined" ? location.pathname : "";
      return `${e?.name ?? "Error"}: ${(e?.message ?? String(error)).slice(0, 220)} · ${where} · ${ua.slice(0, 160)}`;
    } catch { return "sin detalle"; }
  })();
  // Archivo viejo en el navegador (pasa en WhatsApp tras una publicación): se recarga una sola vez.
  const chunk = isChunkLoadError(error);
  useEffectRoot(() => {
    if (chunk && reloadOnce()) return;
    try {
      void logClientError({ data: { kind: chunk ? "carga-modulo" : "error-pagina", message: detail.slice(0, 600), path: typeof location !== "undefined" ? location.pathname.slice(0, 200) : "", ua: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 300) : "" } }).catch(() => {});
    } catch { /* sin registro */ }
  }, [chunk, detail]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <RecoveryNavigation />
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página no se cargó
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo falló de nuestro lado. Puedes intentarlo de nuevo o volver al inicio. Si ya pagaste y no ves tu simulacro, escríbenos y te ayudamos de inmediato.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button
            variant="default"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Intentar de nuevo
          </Button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Ir al inicio
          </a>
          <a
            href={`https://wa.me/573018747379?text=${encodeURIComponent(`Hola, la página de EDUCALEX no me carga. ¿Me ayudan? Detalle: ${detail}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-[#1b7f3b] px-4 py-2 text-sm font-medium text-white transition-colors hover:brightness-110"
          >
            Pedir ayuda por WhatsApp
          </a>
        </div>
        <p className="mt-6 break-words text-left text-[11px] leading-snug text-muted-foreground" aria-label="Detalle técnico">Detalle técnico: {detail}</p>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "EDUCALEX – Academia Inteligente de Educación" },
      { name: "description", content: "Preparación y formación docente en Colombia. Aprende. Avanza. Transforma." },
      { name: "author", content: "EDUCALEX" },
      { name: "facebook-domain-verification", content: "s9a4wkxtkqej0absyoj1ydjfdjkw48" },
      { property: "og:title", content: "EDUCALEX – Academia Inteligente de Educación" },
      { property: "og:description", content: "Tu aliado en la preparación y formación docente en Colombia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://www.educalex.co/og-educalex.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "EDUCALEX: prepárate para el concurso docente en Colombia" },
      { property: "og:locale", content: "es_CO" },
      { property: "og:site_name", content: "EDUCALEX" },
      { name: "twitter:image", content: "https://www.educalex.co/og-educalex.jpg" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@700;800&family=Poppins:wght@500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <AccountProvider><SiteHeader />
      <PracticeSessionProvider><main><Outlet /></main></PracticeSessionProvider>
      <SiteFooter /><SafeBoundary name="inicio-flotante"><HomeLauncher /></SafeBoundary><SafeBoundary name="whatsapp"><WhatsappLauncher /></SafeBoundary><SafeBoundary name="educatia"><EducatiaLauncher /></SafeBoundary><SafeBoundary name="meta"><MetaPixel /></SafeBoundary><SafeBoundary name="google"><GoogleTag /></SafeBoundary><SafeBoundary name="proteccion"><ContentProtection /></SafeBoundary><PurchaseSummaryHost /><SafeBoundary name="activar-compra"><PurchaseActivation /></SafeBoundary><SafeBoundary name="enlace-vencido"><AccessLinkHelp /></SafeBoundary></AccountProvider>
    </QueryClientProvider>
  );
}
