-- Briefings da Miolix Studio.
-- Execute no SQL Editor do Supabase (ou via MCP: apply_migration).
-- RLS: visitante anônimo só INSERE; usuário autenticado (admin) lê e apaga.

create table if not exists public.briefings (
  id bigint generated always as identity primary key,
  code text not null unique,
  created_at timestamptz not null default now(),
  tipo text,
  nome text,
  email text,
  whatsapp text,
  answers jsonb not null default '{}'::jsonb,
  markdown text not null default ''
);

create index if not exists briefings_created_at_idx on public.briefings (created_at desc);

alter table public.briefings enable row level security;

-- Privilegios explícitos (o Supabase já concede defaults, mas isto deixa a intenção clara).
grant usage on schema public to anon, authenticated;
grant insert on public.briefings to anon;
grant select, delete on public.briefings to authenticated;

-- Visitante pode enviar, mas NÃO pode ler nada.
drop policy if exists "briefings_anon_insert" on public.briefings;
create policy "briefings_anon_insert"
  on public.briefings for insert to anon
  with check (true);

-- Só usuários autenticados (o admin) podem ler e apagar.
drop policy if exists "briefings_admin_select" on public.briefings;
create policy "briefings_admin_select"
  on public.briefings for select to authenticated
  using (true);

drop policy if exists "briefings_admin_delete" on public.briefings;
create policy "briefings_admin_delete"
  on public.briefings for delete to authenticated
  using (true);

-- TODO[SEGURANÇA]: INSERT anônimo ilimitado aceita spam.
-- Se isso virar problema, adicionar rate limit (Edge Function) ou CAPTCHA antes do envio.
