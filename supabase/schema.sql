-- Run once in the Supabase SQL editor.
create table if not exists reports (
  id text primary key,
  lines jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  company text,
  role text,
  spend_band text,
  report_id text references reports(id),
  price_alerts boolean not null default false,
  created_at timestamptz not null default now()
);

-- The app only talks to these tables with the service key from the server.
-- Turn RLS on with no policies so the public anon key can read nothing.
alter table reports enable row level security;
alter table leads enable row level security;
