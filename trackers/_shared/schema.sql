-- Nilowave trackers — storage and sync schema (Supabase / Postgres).
-- Identity comes from Clerk (Supabase third-party auth); Supabase Auth is not used,
-- so every policy reads the Clerk subject out of the JWT: auth.jwt() ->> 'sub'.
--
-- The server stores what the member typed; it does not compute their numbers.
-- Reports are computed on the device from the local store, so the app keeps
-- working with no network and the server stays a meeting point, not a dependency.

-- One table per tracker. Same envelope everywhere, so one sync engine serves all of them.
--   id, user_id, rev, updated_at, device, deleted, payload, server_ts
do $$
declare
  t text;
  tables text[] := array[
    'money_rows',    -- Global Freelancer Money Tracker
    'invoice_rows',  -- Freelancer Invoice & Payment Tracker
    'quote_rows',    -- Freelance Rate & Quote Calculator
    'content_rows',  -- Creator Content OS
    'youtube_rows',  -- YouTube Creator Income & Expense Tracker
    'etsy_rows',     -- Etsy Seller Profit Tracker
    'rideshare_rows' -- Rideshare Driver Income & Expense Tracker
  ];
begin
  foreach t in array tables loop
    execute format($f$
      create table if not exists public.%I (
        id          text primary key,
        user_id     text not null,
        rev         integer not null default 1,
        updated_at  timestamptz not null,
        device      text,
        deleted     boolean not null default false,
        payload     jsonb not null default '{}'::jsonb,
        server_ts   timestamptz not null default now()
      )$f$, t);
    execute format('create index if not exists %I on public.%I (user_id, updated_at)', t || '_user_updated_idx', t);
    execute format('alter table public.%I enable row level security', t);
    -- a member sees and writes only their own rows
    execute format($p$
      drop policy if exists %I on public.%I;
      create policy %I on public.%I
        for all
        using (user_id = (auth.jwt() ->> 'sub'))
        with check (user_id = (auth.jwt() ->> 'sub'))
      $p$, t || '_own', t, t || '_own', t);
  end loop;
end $$;

-- The losing version of any write that arrived late, kept so nothing disappears.
create table if not exists public.conflicts (
  id          bigserial primary key,
  user_id     text not null,
  tbl         text not null,
  row_id      text not null,
  losing      jsonb not null,
  winning     jsonb not null,
  seen_at     timestamptz not null default now()
);
create index if not exists conflicts_user_idx on public.conflicts (user_id, seen_at desc);
alter table public.conflicts enable row level security;
drop policy if exists conflicts_own on public.conflicts;
create policy conflicts_own on public.conflicts
  for all
  using (user_id = (auth.jwt() ->> 'sub'))
  with check (user_id = (auth.jwt() ->> 'sub'));

-- Push a batch for one tracker. Accepts a row only when it is newer than what is
-- stored; otherwise returns the stored row so the client can keep both.
-- Table name is whitelisted, so the dynamic SQL cannot be pointed anywhere else.
create or replace function public.push_rows(p_table text, p_rows jsonb)
returns jsonb
language plpgsql
security invoker
as $$
declare
  allowed text[] := array['money_rows','invoice_rows','quote_rows','content_rows','youtube_rows','etsy_rows','rideshare_rows'];
  uid text := (auth.jwt() ->> 'sub');
  item jsonb;
  stored public.money_rows%rowtype;
  out_rows jsonb := '[]'::jsonb;
  accepted boolean;
  losing jsonb;
  winning jsonb;
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;
  if not (p_table = any(allowed)) then
    raise exception 'unknown tracker table: %', p_table;
  end if;

  for item in select * from jsonb_array_elements(p_rows) loop
    execute format('select * from public.%I where id = $1 and user_id = $2', p_table)
      into stored using item ->> 'id', uid;

    if stored.id is null then
      execute format(
        'insert into public.%I (id, user_id, rev, updated_at, device, deleted, payload, server_ts)
         values ($1,$2,$3,$4,$5,$6,$7, now())', p_table)
        using item ->> 'id', uid,
              coalesce((item ->> 'rev')::int, 1),
              (item ->> 'updated_at')::timestamptz,
              item ->> 'device',
              coalesce((item ->> 'deleted')::boolean, false),
              coalesce(item -> 'payload', '{}'::jsonb);
      accepted := true;
      winning := item;
    else
      accepted := (item ->> 'updated_at')::timestamptz > stored.updated_at
                  or ((item ->> 'updated_at')::timestamptz = stored.updated_at
                      and coalesce(item ->> 'device','') > coalesce(stored.device,''));
      if accepted then
        losing := to_jsonb(stored);
        execute format(
          'update public.%I set rev=$3, updated_at=$4, device=$5, deleted=$6, payload=$7, server_ts=now()
           where id=$1 and user_id=$2', p_table)
          using item ->> 'id', uid,
                coalesce((item ->> 'rev')::int, stored.rev + 1),
                (item ->> 'updated_at')::timestamptz,
                item ->> 'device',
                coalesce((item ->> 'deleted')::boolean, false),
                coalesce(item -> 'payload', '{}'::jsonb);
        winning := item;
      else
        losing := item;
        winning := to_jsonb(stored);
      end if;
    end if;

    if losing is not null then
      insert into public.conflicts (user_id, tbl, row_id, losing, winning)
      values (uid, p_table, item ->> 'id', losing, winning);
    end if;

    out_rows := out_rows || jsonb_build_array(jsonb_build_object(
      'id', item ->> 'id',
      'accepted', accepted,
      'row', winning
    ));
    losing := null;
    winning := null;
  end loop;

  return out_rows;
end $$;

-- Pull is plain PostgREST: select * from <table> where updated_at > cursor order by updated_at.
-- RLS keeps it to the caller's rows.
