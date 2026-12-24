-- S1: minimal jadval (to'liq model S2'da). RLS yoqilgan, siyosat yo'q:
-- faqat server (service role) yozadi va o'qiydi. Brauzer bazaga to'g'ridan-to'g'ri kirmaydi.
create table if not exists ovqat_yozuvlari (
  id uuid primary key default gen_random_uuid(),
  user_id uuid null,
  nomi text not null,
  gramm integer,
  kaloriya integer not null,
  oqsil numeric not null default 0,
  yog numeric not null default 0,
  uglevod numeric not null default 0,
  vaqt timestamptz not null default now()
);

alter table ovqat_yozuvlari enable row level security;

create index if not exists ovqat_yozuvlari_vaqt_idx on ovqat_yozuvlari (vaqt desc);
