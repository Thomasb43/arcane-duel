-- Separate World of Eldoria project, cosmetic shared world only.
create table public.eldoria_world_players(
 user_id uuid primary key references public.eldoria_players(user_id) on delete cascade,
 zone text not null check(zone in ('human','dwarf','orc','leonari','silver','emerald','moor','thorn','shadow','desert','north','dragon','fire','storm')),
 x real not null check(x between -55 and 55),
 z real not null check(z between -55 and 55),
 yaw real not null check(yaw between -3.2 and 3.2),
 moving boolean not null default false,
 appearance jsonb not null check(jsonb_typeof(appearance)='object' and octet_length(appearance::text)<=1024),
 last_seen timestamptz not null default now()
);
create index eldoria_world_zone_seen on public.eldoria_world_players(zone,last_seen desc);
alter table public.eldoria_world_players enable row level security;
revoke all on public.eldoria_world_players from public,anon,authenticated;
grant select,insert,delete on public.eldoria_world_players to authenticated;
grant update(zone,x,z,yaw,moving,appearance) on public.eldoria_world_players to authenticated;
create policy world_read on public.eldoria_world_players for select to authenticated using(user_id=(select auth.uid()) or last_seen>now()-interval '16 seconds');
create policy world_join on public.eldoria_world_players for insert to authenticated with check(user_id=(select auth.uid()) and last_seen between now()-interval '5 seconds' and now()+interval '1 second');
create policy world_move on public.eldoria_world_players for update to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
create policy world_leave on public.eldoria_world_players for delete to authenticated using(user_id=(select auth.uid()));
create function public.eldoria_world_touch() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if tg_op='UPDATE' then
  if old.last_seen>clock_timestamp()-interval '350 milliseconds' then raise exception 'Movement updates too frequent'; end if;
 end if;
 new.last_seen=clock_timestamp();
 return new;
end;$$;
revoke all on function public.eldoria_world_touch() from public,anon,authenticated;
create trigger eldoria_world_touch before insert or update on public.eldoria_world_players for each row execute function public.eldoria_world_touch();
-- This alpha stores display coordinates, never authoritative combat, currency or ranks.
