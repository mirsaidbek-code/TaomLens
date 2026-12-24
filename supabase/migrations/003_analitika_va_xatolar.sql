-- S6: kunlik faol foydalanuvchilar analitikasi va jonli xatolar jurnali.

create table if not exists analitika_hodisalar (
  id uuid primary key default gen_random_uuid(),
  user_id uuid null references auth.users(id) on delete set null,
  hodisa text not null,
  tafsilot jsonb not null default '{}'::jsonb,
  vaqt timestamptz not null default now()
);

create index if not exists analitika_hodisalar_vaqt_idx
  on analitika_hodisalar (vaqt desc);

create index if not exists analitika_hodisalar_hodisa_idx
  on analitika_hodisalar (hodisa, vaqt desc);

alter table analitika_hodisalar enable row level security;

-- Foydalanuvchi faqat o'z hodisasini yozadi; o'qish faqat Supabase Dashboard / service role orqali
drop policy if exists "analitika_insert_own" on analitika_hodisalar;
create policy "analitika_insert_own" on analitika_hodisalar
  for insert with check (auth.uid() = user_id or user_id is null);

grant insert on table public.analitika_hodisalar to authenticated, anon;

-- Muvaffaqiyat mezoni ko'rinishi: har kuni nechta foydalanuvchi rasm tahlil qildi va faol bo'ldi
create or replace view kunlik_statistika as
select
  date_trunc('day', vaqt)::date as sana,
  count(distinct user_id) as faol_foydalanuvchilar,
  count(distinct user_id) filter (where hodisa = 'rasm_tahlil') as rasm_olgan_foydalanuvchilar,
  count(*) filter (where hodisa = 'rasm_tahlil') as jami_rasm_tahlili,
  count(*) filter (where hodisa = 'ovqat_saqlandi') as saqlangan_ovqatlar,
  count(*) filter (where hodisa = 'xato') as xatolar_soni
from analitika_hodisalar
group by 1
order by 1 desc;
