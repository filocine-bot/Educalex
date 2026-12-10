-- EDUCALEX · Marketing, publicidad y ventas (10 dic. 2026).
-- Pegar y ejecutar UNA sola vez en Supabase → SQL Editor. No toca pagos, Wompi ni usuarios.
-- Las tablas no tienen políticas: solo el servidor (clave de servicio) lee y escribe.

-- 1) Eventos de medición propia, anónimos: sin correo, sin nombre, sin IP, sin cookies.
create table if not exists public.marketing_events (
  id bigserial primary key,
  at timestamptz not null default now(),
  event text not null,          -- visita, programa, simulacro_inicio, simulacro_fin, clic_comprar, clic_whatsapp, registro
  path text,
  program text,                 -- ingreso-docente, ascenso-reubicacion, rector, coordinador
  source text,                  -- utm_source o sitio de procedencia (google, facebook, instagram, whatsapp, directo…)
  medium text,
  campaign text,
  device text                   -- celular, tableta, computador
);
alter table public.marketing_events enable row level security;
create index if not exists marketing_events_at_idx on public.marketing_events (at desc);
create index if not exists marketing_events_event_idx on public.marketing_events (event, at desc);

-- 2) Campañas publicitarias (las registra la administradora; nada se activa desde aquí).
create table if not exists public.marketing_campaigns (
  id uuid primary key default gen_random_uuid(),
  program text not null,
  platform text not null,       -- Facebook, Instagram, Google Ads
  name text not null,
  objective text,
  audience text,
  daily_budget numeric default 0,
  total_budget numeric default 0,
  start_date date,
  end_date date,
  spend numeric default 0,      -- inversión realizada (la escribe la administradora desde Meta o Google)
  leads integer default 0,      -- clientes potenciales que reporta la plataforma
  attributed_sales integer default 0,
  attributed_revenue numeric default 0,
  status text not null default 'Borrador',  -- Borrador, Lista, Activa, Pausada, Terminada
  notes text,
  updated_at timestamptz not null default now()
);
alter table public.marketing_campaigns enable row level security;

-- 3) Seguimiento comercial de cuentas registradas.
create table if not exists public.marketing_followups (
  user_id uuid primary key,
  status text not null default 'Sin contactar',  -- Sin contactar, Contactado, Interesado, Compró, No interesado
  consent boolean not null default false,          -- autorizó comunicaciones comerciales (confirmado por la administradora)
  notes text,
  updated_at timestamptz not null default now()
);
alter table public.marketing_followups enable row level security;
