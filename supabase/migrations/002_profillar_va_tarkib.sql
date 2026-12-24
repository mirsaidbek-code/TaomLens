-- S2 & S3: to'liq ma'lumot modeli, rasm ombori va RLS himoyasi.
-- S1'dagi mavjud ovqat_yozuvlari yozuvlari saqlanib qoladi.

alter table ovqat_yozuvlari
  add column if not exists rasm_url text null;

create index if not exists ovqat_yozuvlari_user_vaqt_idx
  on ovqat_yozuvlari (user_id, vaqt desc);

-- 1. Profillar jadvali
create table if not exists profillar (
  id uuid primary key references auth.users(id) on delete cascade,
  ism text not null default '',
  avatar_url text null,
  til text not null default 'uz' check (til in ('uz', 'ru', 'en')),
  jins text not null default 'ayol' check (jins in ('ayol', 'erkak')),
  yosh integer not null default 25 check (yosh between 10 and 120),
  boy_sm numeric not null default 170 check (boy_sm between 80 and 250),
  vazn_kg numeric not null default 70 check (vazn_kg between 20 and 300),
  faollik text not null default 'ortacha' check (faollik in ('kam', 'yengil', 'ortacha', 'faol', 'juda_faol')),
  maqsad text not null default 'saqlash' check (maqsad in ('ozish', 'saqlash', 'semirish')),
  kunlik_kaloriya integer not null default 2000,
  kunlik_oqsil integer not null default 120,
  kunlik_yog integer not null default 65,
  kunlik_uglevod integer not null default 230,
  rozilik_berilgan boolean not null default false,
  rozilik_vaqti timestamptz null,
  yangilangan_vaqt timestamptz not null default now()
);

alter table profillar enable row level security;

drop policy if exists "profillar_select_own" on profillar;
create policy "profillar_select_own" on profillar
  for select using (auth.uid() = id);

drop policy if exists "profillar_insert_own" on profillar;
create policy "profillar_insert_own" on profillar
  for insert with check (auth.uid() = id);

drop policy if exists "profillar_update_own" on profillar;
create policy "profillar_update_own" on profillar
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- 2. Ovqat yozuvlari RLS (har foydalanuvchi faqat o'zinikini ko'radi va o'zgartiradi)
drop policy if exists "ovqat_select_own" on ovqat_yozuvlari;
create policy "ovqat_select_own" on ovqat_yozuvlari
  for select using (auth.uid() = user_id);

drop policy if exists "ovqat_insert_own" on ovqat_yozuvlari;
create policy "ovqat_insert_own" on ovqat_yozuvlari
  for insert with check (auth.uid() = user_id);

drop policy if exists "ovqat_update_own" on ovqat_yozuvlari;
create policy "ovqat_update_own" on ovqat_yozuvlari
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "ovqat_delete_own" on ovqat_yozuvlari;
create policy "ovqat_delete_own" on ovqat_yozuvlari
  for delete using (auth.uid() = user_id);

-- 3. Ovqat tarkibi jadvali (ovqat ichidagi mahsulotlar va grammi)
create table if not exists ovqat_tarkibi (
  id uuid primary key default gen_random_uuid(),
  ovqat_id uuid not null references ovqat_yozuvlari(id) on delete cascade,
  nomi text not null,
  gramm integer not null default 0,
  kaloriya integer not null default 0,
  oqsil numeric not null default 0,
  yog numeric not null default 0,
  uglevod numeric not null default 0
);

create index if not exists ovqat_tarkibi_ovqat_idx on ovqat_tarkibi (ovqat_id);

alter table ovqat_tarkibi enable row level security;

drop policy if exists "tarkib_all_own" on ovqat_tarkibi;
create policy "tarkib_all_own" on ovqat_tarkibi
  for all using (
    exists (
      select 1 from ovqat_yozuvlari o
      where o.id = ovqat_tarkibi.ovqat_id and o.user_id = auth.uid()
    )
  ) with check (
    exists (
      select 1 from ovqat_yozuvlari o
      where o.id = ovqat_tarkibi.ovqat_id and o.user_id = auth.uid()
    )
  );

-- 4. Shaxsiy rasm ombori (ovqat-rasmlari bucket)
insert into storage.buckets (id, name, public)
values ('ovqat-rasmlari', 'ovqat-rasmlari', false)
on conflict (id) do nothing;

drop policy if exists "rasm_select_own" on storage.objects;
create policy "rasm_select_own" on storage.objects
  for select using (
    bucket_id = 'ovqat-rasmlari'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "rasm_insert_own" on storage.objects;
create policy "rasm_insert_own" on storage.objects
  for insert with check (
    bucket_id = 'ovqat-rasmlari'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "rasm_delete_own" on storage.objects;
create policy "rasm_delete_own" on storage.objects
  for delete using (
    bucket_id = 'ovqat-rasmlari'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- 5. Jadval darajasidagi ruxsatlar (RLS ustidan)
grant usage on schema public to authenticated, anon;
grant select, insert, update, delete on table public.profillar to authenticated;
grant select, insert, update, delete on table public.ovqat_yozuvlari to authenticated;
grant select, insert, update, delete on table public.ovqat_tarkibi to authenticated;

