-- Maqsadli vazn (necha kg gacha ozish yoki semirish)
alter table profillar
  add column if not exists maqsad_vazn_kg numeric null
  check (maqsad_vazn_kg is null or (maqsad_vazn_kg between 20 and 300));
