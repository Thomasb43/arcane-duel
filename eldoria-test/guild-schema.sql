-- Alpha 5.2: guild state is private; only the checked RPC exposes it.
create schema eldoria_guild_private;
revoke all on schema eldoria_guild_private from public,anon,authenticated;
grant usage on schema eldoria_guild_private to authenticated;
create table eldoria_guild_private.guilds(
 id uuid primary key default gen_random_uuid(),
 name text not null check(char_length(name) between 3 and 32),
 crest text not null check(crest in ('lion','dragon','wolf','sun','moon','shield')),
 leader uuid not null references public.eldoria_players(user_id) on delete cascade,
 xp integer not null default 0 check(xp>=0),
 created_at timestamptz not null default now()
);
create unique index guild_unique_name on eldoria_guild_private.guilds(lower(name));
create table eldoria_guild_private.members(
 user_id uuid primary key references public.eldoria_players(user_id) on delete cascade,
 guild_id uuid not null references eldoria_guild_private.guilds(id) on delete cascade,
 role text not null check(role in ('leader','officer','member','recruit')),
 joined_at timestamptz not null default now()
);
create index guild_members_idx on eldoria_guild_private.members(guild_id);
create table eldoria_guild_private.invites(
 guild_id uuid not null references eldoria_guild_private.guilds(id) on delete cascade,
 target uuid not null references public.eldoria_players(user_id) on delete cascade,
 sender uuid not null references public.eldoria_players(user_id) on delete cascade,
 created_at timestamptz not null default now(),
 primary key(guild_id,target)
);
create index guild_invite_target on eldoria_guild_private.invites(target);
create table eldoria_guild_private.messages(
 id bigint generated always as identity primary key,
 guild_id uuid not null references eldoria_guild_private.guilds(id) on delete cascade,
 sender uuid not null references public.eldoria_players(user_id) on delete cascade,
 body text not null check(char_length(body) between 1 and 500),
 created_at timestamptz not null default now()
);
create index guild_messages_recent on eldoria_guild_private.messages(guild_id,created_at desc);
create index guild_messages_sender on eldoria_guild_private.messages(sender,created_at desc);
create table eldoria_guild_private.contributions(
 user_id uuid not null references public.eldoria_players(user_id) on delete cascade,
 guild_id uuid not null references eldoria_guild_private.guilds(id) on delete cascade,
 day date not null,
 primary key(user_id,day)
);
create index guild_contrib_day on eldoria_guild_private.contributions(guild_id,day);
create table eldoria_guild_private.claims(
 guild_id uuid not null references eldoria_guild_private.guilds(id) on delete cascade,
 mission text not null check(mission in ('daily','weekly')),
 period date not null,
 primary key(guild_id,mission,period)
);
alter table eldoria_guild_private.guilds enable row level security;
alter table eldoria_guild_private.members enable row level security;
alter table eldoria_guild_private.invites enable row level security;
alter table eldoria_guild_private.messages enable row level security;
alter table eldoria_guild_private.contributions enable row level security;
alter table eldoria_guild_private.claims enable row level security;
revoke all on all tables in schema eldoria_guild_private from public,anon,authenticated;
create function eldoria_guild_private.action(op text,p jsonb default '{}'::jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 uid uuid:=auth.uid(); gid uuid; g eldoria_guild_private.guilds%rowtype;
 r text; target_id uuid; target_role text; inv_id uuid; nm text; crest_value text;
 msg text; today date:=(now() at time zone 'UTC')::date; week_start date:=date_trunc('week',now() at time zone 'UTC')::date;
 daily_count int; weekly_count int; result jsonb; inserted int; lv int;
begin
 if uid is null then raise exception 'Anmeldung erforderlich';end if;
 if not exists(select 1 from public.eldoria_players where user_id=uid) then raise exception 'Speichere zuerst deinen Spielernamen im Online-Menü';end if;
 if op not in ('read','create','invite','accept','decline','rank','transfer','remove','leave','disband','chat','delete_chat','contribute','crest') then raise exception 'Unbekannte Gildenaktion';end if;
 if op<>'read' then perform pg_catalog.pg_advisory_xact_lock(8152052);end if;
 select guild_id,role into gid,r from eldoria_guild_private.members where user_id=uid;
 if gid is not null then select * into g from eldoria_guild_private.guilds where id=gid;end if;
 if op='create' then
  if gid is not null then raise exception 'Du bist bereits in einer Gilde';end if;
  nm:=trim(coalesce(p->>'name',''));crest_value:=p->>'crest';
  if char_length(nm)<3 or char_length(nm)>32 or nm~'[[:cntrl:]]' then raise exception 'Gildenname: 3 bis 32 Zeichen';end if;
  if crest_value is null or crest_value not in ('lion','dragon','wolf','sun','moon','shield') then raise exception 'Ungültiges Wappen';end if;
  insert into eldoria_guild_private.guilds(name,crest,leader) values(nm,crest_value,uid) returning id into gid;
  insert into eldoria_guild_private.members values(uid,gid,'leader',now());
  delete from eldoria_guild_private.invites where target=uid;
 elsif op='invite' then
  if gid is null or r not in ('leader','officer') then raise exception 'Nur Gildenleitung und Offiziere können einladen';end if;
  select user_id into target_id from public.eldoria_players where nickname=trim(p->>'nickname');
  if target_id is null or target_id=uid or exists(select 1 from eldoria_guild_private.members where user_id=target_id) then raise exception 'Spieler nicht verfügbar';end if;
  if (select count(*) from eldoria_guild_private.members where guild_id=gid)>=50 then raise exception 'Gilde ist voll';end if;
  delete from eldoria_guild_private.invites where guild_id=gid and created_at<now()-interval '7 days';
  if (select count(*) from eldoria_guild_private.invites where guild_id=gid)>=50 then raise exception 'Zu viele offene Einladungen';end if;
  insert into eldoria_guild_private.invites(guild_id,target,sender) values(gid,target_id,uid) on conflict(guild_id,target) do nothing;
 elsif op='accept' or op='decline' then
  inv_id:=(p->>'guild_id')::uuid;
  if op='accept' then
   if gid is not null then raise exception 'Verlasse zuerst deine Gilde';end if;
   if not exists(select 1 from eldoria_guild_private.invites where guild_id=inv_id and target=uid and created_at>=now()-interval '7 days') then raise exception 'Einladung abgelaufen';end if;
   if (select count(*) from eldoria_guild_private.members where guild_id=inv_id)>=50 then raise exception 'Gilde ist voll';end if;
   insert into eldoria_guild_private.members values(uid,inv_id,'recruit',now());
   delete from eldoria_guild_private.invites where target=uid;
  else delete from eldoria_guild_private.invites where guild_id=inv_id and target=uid;end if;
 elsif op='rank' or op='transfer' or op='remove' then
  if gid is null or r not in ('leader','officer') then raise exception 'Keine Berechtigung';end if;
  target_id:=(p->>'user_id')::uuid;
  select role into target_role from eldoria_guild_private.members where user_id=target_id and guild_id=gid;
  if target_role is null or target_id=uid or target_role='leader' then raise exception 'Ungültiges Mitglied';end if;
  if op='rank' then
   if r<>'leader' or coalesce(p->>'role','') not in ('officer','member','recruit') then raise exception 'Nur die Gildenleitung vergibt Ränge';end if;
   update eldoria_guild_private.members set role=p->>'role' where user_id=target_id and guild_id=gid;
  elsif op='transfer' then
   if r<>'leader' then raise exception 'Nur die Gildenleitung kann die Leitung übertragen';end if;
   update eldoria_guild_private.guilds set leader=target_id where id=gid;
   update eldoria_guild_private.members set role='leader' where user_id=target_id;
   update eldoria_guild_private.members set role='officer' where user_id=uid;
  else
   if r='officer' and target_role='officer' then raise exception 'Keine Berechtigung';end if;
   delete from eldoria_guild_private.members where user_id=target_id and guild_id=gid;
  end if;
 elsif op='leave' or op='disband' then
  if gid is null then raise exception 'Du bist in keiner Gilde';end if;
  if op='disband' then
   if r<>'leader' or (select count(*) from eldoria_guild_private.members where guild_id=gid)<>1 then raise exception 'Nur eine Gilde ohne weitere Mitglieder kann aufgelöst werden';end if;
   delete from eldoria_guild_private.guilds where id=gid;
  else
   if r='leader' then raise exception 'Übertrage zuerst die Gildenleitung oder löse deine leere Gilde auf';end if;
   delete from eldoria_guild_private.members where user_id=uid;
  end if;
 elsif op='crest' then
  if gid is null or r<>'leader' or coalesce(p->>'crest','') not in ('lion','dragon','wolf','sun','moon','shield') then raise exception 'Ungültige Wappenänderung';end if;
  update eldoria_guild_private.guilds set crest=p->>'crest' where id=gid;
 elsif op='chat' then
  if gid is null then raise exception 'Du bist in keiner Gilde';end if;
  msg:=trim(coalesce(p->>'body',''));if char_length(msg)<1 or char_length(msg)>500 then raise exception 'Nachricht: 1 bis 500 Zeichen';end if;
  if exists(select 1 from eldoria_guild_private.messages where sender=uid and created_at>now()-interval '2 seconds') then raise exception 'Bitte langsamer schreiben';end if;
  insert into eldoria_guild_private.messages(guild_id,sender,body) values(gid,uid,msg);
 elsif op='delete_chat' then
  if gid is null then raise exception 'Du bist in keiner Gilde';end if;
  delete from eldoria_guild_private.messages where guild_id=gid and id=(p->>'id')::bigint and (sender=uid or r in ('leader','officer'));
 elsif op='contribute' then
  if gid is null then raise exception 'Du bist in keiner Gilde';end if;
  insert into eldoria_guild_private.contributions(user_id,guild_id,day) values(uid,gid,today) on conflict(user_id,day) do nothing;
  get diagnostics inserted=row_count;
  if inserted=0 then raise exception 'Heute bereits beigetragen';end if;
  update eldoria_guild_private.guilds set xp=xp+100 where id=gid;
  select count(*) into daily_count from eldoria_guild_private.contributions where guild_id=gid and day=today;
  select count(*) into weekly_count from eldoria_guild_private.contributions where guild_id=gid and day>=week_start and day<=today;
  if daily_count>=3 then
   insert into eldoria_guild_private.claims values(gid,'daily',today) on conflict do nothing;
   get diagnostics inserted=row_count;if inserted=1 then update eldoria_guild_private.guilds set xp=xp+200 where id=gid;end if;
  end if;
  if weekly_count>=10 then
   insert into eldoria_guild_private.claims values(gid,'weekly',week_start) on conflict do nothing;
   get diagnostics inserted=row_count;if inserted=1 then update eldoria_guild_private.guilds set xp=xp+800 where id=gid;end if;
  end if;
 end if;
 gid:=null;r:=null;
 select guild_id,role into gid,r from eldoria_guild_private.members where user_id=uid;
 if gid is null then
  return jsonb_build_object('guild',null,'invites',coalesce((select jsonb_agg(jsonb_build_object('id',i.guild_id,'name',gg.name,'crest',gg.crest) order by i.created_at desc) from eldoria_guild_private.invites i join eldoria_guild_private.guilds gg on gg.id=i.guild_id where i.target=uid and i.created_at>=now()-interval '7 days'),'[]'::jsonb));
 end if;
 select * into g from eldoria_guild_private.guilds where id=gid;
 lv:=least(25,1+g.xp/400);
 select count(*) into daily_count from eldoria_guild_private.contributions where guild_id=gid and day=today;
 select count(*) into weekly_count from eldoria_guild_private.contributions where guild_id=gid and day>=week_start and day<=today;
 return jsonb_build_object('guild',jsonb_build_object('id',gid,'name',g.name,'crest',g.crest,'xp',g.xp,'level',lv,'role',r,'leader',g.leader),
  'daily',daily_count,'weekly',weekly_count,'contributed',exists(select 1 from eldoria_guild_private.contributions where user_id=uid and day=today),
  'members',coalesce((select jsonb_agg(jsonb_build_object('id',m.user_id,'name',ep.nickname,'role',m.role) order by case m.role when 'leader' then 0 when 'officer' then 1 when 'member' then 2 else 3 end,ep.nickname) from eldoria_guild_private.members m join public.eldoria_players ep on ep.user_id=m.user_id where m.guild_id=gid),'[]'::jsonb),
  'messages',coalesce((select jsonb_agg(jsonb_build_object('id',q.id,'sender',q.sender,'name',q.nickname,'body',q.body,'at',q.created_at) order by q.created_at,q.id) from (select m.*,ep.nickname from eldoria_guild_private.messages m join public.eldoria_players ep on ep.user_id=m.sender where m.guild_id=gid order by m.created_at desc,m.id desc limit 60) q),'[]'::jsonb));
end;$$;
revoke all on function eldoria_guild_private.action(text,jsonb) from public,anon,authenticated;
grant execute on function eldoria_guild_private.action(text,jsonb) to authenticated;
create function public.eldoria_guild_action(op text,p jsonb default '{}'::jsonb) returns jsonb language sql security invoker set search_path='' as $$select eldoria_guild_private.action(op,p)$$;
revoke all on function public.eldoria_guild_action(text,jsonb) from public,anon,authenticated;
grant execute on function public.eldoria_guild_action(text,jsonb) to authenticated;
