-- Song-Wünsche für ai-chehuehnchen.github.io/wish/
-- Speichert nur: Zeitpunkt, Dark-Agent-Nummer, Wunschtext (≤ 280 Zeichen), optional X-Handle.
-- Keine IP-Adresse, keine E-Mail, kein Cookie. Nichts davon wird öffentlich angezeigt.
-- Einmal im Supabase-Dashboard unter "SQL Editor" ausführen (Projekt joivqdwmeunoepfalkya).

create table if not exists public.song_wishes (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  agent int not null check (agent between 1 and 7777),
  wish text not null check (char_length(wish) between 3 and 280),
  x_handle text check (x_handle is null or x_handle ~ '^[A-Za-z0-9_]{1,15}$'),
  done boolean not null default false
);

-- Direkter Zugriff gesperrt: keine Policies → anon darf weder lesen noch schreiben.
alter table public.song_wishes enable row level security;

-- Einziger Schreibweg für die Website. Prüft die Eingaben und bremst Spam
-- (höchstens 100 Wünsche pro Tag insgesamt, kein gleicher Text zweimal am Tag).
create or replace function public.add_song_wish(p_agent int, p_wish text, p_x text default null)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  w text := btrim(coalesce(p_wish, ''));
  x text := nullif(btrim(ltrim(coalesce(p_x, ''), '@')), '');
begin
  if p_agent is null or p_agent < 1 or p_agent > 7777 then
    return json_build_object('ok', false, 'error', 'agent');
  end if;
  if char_length(w) < 3 or char_length(w) > 280 then
    return json_build_object('ok', false, 'error', 'wish');
  end if;
  if x is not null and x !~ '^[A-Za-z0-9_]{1,15}$' then
    return json_build_object('ok', false, 'error', 'x');
  end if;
  if (select count(*) from song_wishes where created_at > now() - interval '1 day') >= 100 then
    return json_build_object('ok', false, 'error', 'busy');
  end if;
  if exists (select 1 from song_wishes where created_at > now() - interval '1 day' and agent = p_agent and lower(wish) = lower(w)) then
    return json_build_object('ok', true);
  end if;
  insert into song_wishes(agent, wish, x_handle) values (p_agent, w, x);
  return json_build_object('ok', true);
end;
$$;

revoke all on function public.add_song_wish(int, text, text) from public;
grant execute on function public.add_song_wish(int, text, text) to anon;

-- Wünsche ansehen (nur im Dashboard, nicht von der Website aus):
--   select created_at, agent, wish, x_handle from song_wishes where not done order by created_at desc;
