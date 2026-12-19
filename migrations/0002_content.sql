-- Bilingual copy overrides and edit history for 99 Labs Admin Studio.
-- Defaults stay in the app dictionary. Only changed keys are stored here.

create table if not exists content_overrides (
  key text primary key,
  en text not null default '',
  zh text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists content_history (
  id bigserial primary key,
  batch_id text not null,
  key text not null,
  en_before text not null default '',
  zh_before text not null default '',
  en_after text not null default '',
  zh_after text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists content_history_batch_idx on content_history (batch_id);
create index if not exists content_history_created_idx on content_history (created_at desc);

create table if not exists content_meta (
  id integer primary key,
  version bigint not null default 1,
  updated_at timestamptz not null default now()
);

insert into content_meta (id, version)
values (1, 1)
on conflict (id) do nothing;
