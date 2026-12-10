-- Eldoria isolated online alpha. Run ONLY in a new Eldoria project, not Rahlstedt.
begin;
create table public.eldoria_players (
 user_id uuid primary key references auth.users(id) on delete cascade,
 nickname text not null unique check (nickname ~ '^[A-Za-z0-9_]{3,20}$')
);
create table public.eldoria_backups (
 user_id uuid primary key references auth.users(id) on delete cascade,
 data jsonb not null check (jsonb_typeof(data)='object' and octet_length(data::text)<=524288),
 updated_at timestamptz not null default now()
);
create table public.eldoria_friends (
 sender uuid not null references auth.users(id) on delete cascade,
 receiver uuid not null references auth.users(id) on delete cascade,
 status text not null default 'pending' check(status in ('pending','accepted')),
 primary key(sender,receiver), check(sender<>receiver)
);
create unique index eldoria_friend_pair on public.eldoria_friends(least(sender,receiver),greatest(sender,receiver));
create table public.eldoria_group_invites (
 leader uuid not null references auth.users(id) on delete cascade,
 guest uuid not null references auth.users(id) on delete cascade,
 status text not null default 'pending' check(status in ('pending','accepted')),
 primary key(leader,guest),check(leader<>guest)
);
create unique index eldoria_group_guest on public.eldoria_group_invites(guest) where status='accepted';
create table public.eldoria_presence (
 user_id uuid primary key references auth.users(id) on delete cascade,
 last_seen timestamptz not null default now()
);
alter table public.eldoria_players enable row level security;
alter table public.eldoria_backups enable row level security;
alter table public.eldoria_friends enable row level security;
alter table public.eldoria_group_invites enable row level security;
alter table public.eldoria_presence enable row level security;
revoke all on public.eldoria_players, public.eldoria_backups, public.eldoria_friends, public.eldoria_group_invites, public.eldoria_presence from public, anon, authenticated;
grant select,insert on public.eldoria_players to authenticated;
grant update(nickname) on public.eldoria_players to authenticated;
grant select,insert,delete on public.eldoria_backups to authenticated;
grant update(data,updated_at) on public.eldoria_backups to authenticated;
grant select,insert,delete on public.eldoria_friends,public.eldoria_group_invites to authenticated;
grant update(status) on public.eldoria_friends,public.eldoria_group_invites to authenticated;
grant select,insert,delete on public.eldoria_presence to authenticated;
grant update(last_seen) on public.eldoria_presence to authenticated;
create policy players_read on public.eldoria_players for select to authenticated using(true);
create policy players_insert on public.eldoria_players for insert to authenticated with check(user_id=(select auth.uid()));
create policy players_update on public.eldoria_players for update to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
create policy backups_own on public.eldoria_backups for all to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
create policy friends_read on public.eldoria_friends for select to authenticated using((select auth.uid()) in (sender,receiver));
create policy friends_send on public.eldoria_friends for insert to authenticated with check(sender=(select auth.uid()) and status='pending');
create policy friends_accept on public.eldoria_friends for update to authenticated using(receiver=(select auth.uid()) and status='pending') with check(receiver=(select auth.uid()) and status='accepted');
create policy friends_remove on public.eldoria_friends for delete to authenticated using((select auth.uid()) in (sender,receiver));
create policy group_read on public.eldoria_group_invites for select to authenticated using((select auth.uid()) in (leader,guest));
create policy group_invite on public.eldoria_group_invites for insert to authenticated with check(leader=(select auth.uid()) and status='pending' and exists(select 1 from public.eldoria_friends f where f.status='accepted' and ((f.sender=leader and f.receiver=guest) or (f.receiver=leader and f.sender=guest))));
create policy group_accept on public.eldoria_group_invites for update to authenticated using(guest=(select auth.uid()) and status='pending') with check(guest=(select auth.uid()) and status='accepted' and exists(select 1 from public.eldoria_friends f where f.status='accepted' and ((f.sender=leader and f.receiver=guest) or (f.receiver=leader and f.sender=guest))));
create policy group_remove on public.eldoria_group_invites for delete to authenticated using((select auth.uid()) in (leader,guest));
create policy presence_read on public.eldoria_presence for select to authenticated using(user_id=(select auth.uid()) or last_seen>now()-interval '75 seconds');
create policy presence_insert on public.eldoria_presence for insert to authenticated with check(user_id=(select auth.uid()) and last_seen between now()-interval '30 seconds' and now()+interval '10 seconds');
create policy presence_update on public.eldoria_presence for update to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()) and last_seen between now()-interval '30 seconds' and now()+interval '10 seconds');
create policy presence_remove on public.eldoria_presence for delete to authenticated using(user_id=(select auth.uid()));
commit;
-- Backups are client-controlled, never authoritative combat, currency or ranking state.
