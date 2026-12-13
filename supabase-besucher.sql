-- Besucherzähler für ai-chehuehnchen.github.io
-- Speichert nur Zeitpunkt und ob es der erste Besuch dieses Browsers war.
-- Keine IP-Adresse, kein Cookie, keine Geräte- oder Personendaten.

create table if not exists public.visits (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  first_visit boolean not null default false
);

-- Direkter Zugriff gesperrt: keine Policies → anon darf weder lesen noch schreiben.
alter table public.visits enable row level security;

-- Besuch zählen und Summen zurückgeben (einziger Schreibweg).
create or replace function public.count_visit(is_new boolean)
returns json
language sql
security definer
set search_path = public
as $$
  insert into visits(first_visit) values (coalesce(is_new, false));
  select json_build_object(
    'visits',   (select count(*) from visits),
    'visitors', (select count(*) from visits where first_visit)
  );
$$;

-- Nur lesen (für Berichte), zählt nichts.
create or replace function public.visit_stats()
returns json
language sql
security definer
set search_path = public
as $$
  select json_build_object(
    'visits',        (select count(*) from visits),
    'visitors',      (select count(*) from visits where first_visit),
    'visits_24h',    (select count(*) from visits where created_at > now() - interval '24 hours'),
    'visitors_24h',  (select count(*) from visits where first_visit and created_at > now() - interval '24 hours')
  );
$$;

revoke all on function public.count_visit(boolean) from public;
revoke all on function public.visit_stats() from public;
grant execute on function public.count_visit(boolean) to anon;
grant execute on function public.visit_stats() to anon;
