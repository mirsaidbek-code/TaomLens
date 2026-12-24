# SPRINT 1 — kesim

**Maqsad:** Ovqat rasmini yuklab, AI natijasini ko'rish va saqlashni boshidan oxirigacha bitta vertikal kesimda ishlatib ko'rish.

**Savol:** Ishlaydimi?

## Tasklar

- [x] Next.js (TypeScript, Tailwind) loyiha skeleti va lokal `npm run dev` bilan ishga tushishi
- [x] Supabase loyihasi ulanishi va `ovqat_yozuvlari` jadvali (minimal maydonlar: nomi, kaloriya, oqsil, yog', uglevod, vaqt)
- [x] Rasm yuklash sahifasi: rasm tanlanadi (kameradan yoki galereyadan) va ko'rinadi
- [x] Rasm tahlili API yo'li: `POST /api/tahlil` — rasmni Gemini'ga yuboradi va taom, gramm, kaloriya, BJU qaytaradi
- [x] Natija ekrani va "Saqlash" tugmasi: natija bazaga yoziladi, bugungi ro'yxatda ko'rinadi
- [x] Gemini bepul tarifi shartlari va limitini o'qib, maxfiylik xavfi va 100 foydalanuvchi hisobini `DECISIONS.md`ga yozish
- [x] `ovqat_yozuvlari`da `user_id` ustuni (hozircha bo'sh) — S3'da eski yozuvlar egasiz qolmasligi uchun

## Qabul mezoni

- Rasm tanlansa, bir necha soniyada taom nomi, kaloriya, oqsil, yog' va uglevod ekranda chiqadi
- "Saqlash" bosilgach ovqat bugungi ro'yxatda ko'rinadi va sahifa yangilansa ham saqlanib qoladi
- Ro'yxatdan o'tish yo'q — hozircha bitta umumiy kundalik

## Hisobot

- 2026-12-23: Next.js skeleti, Supabase jadvali, Gemini rasm tahlili va bosh sahifa qurildi, build tekshirildi (app/page.tsx, app/api/tahlil/route.ts, app/api/ovqat/route.ts, lib/gemini.ts, supabase/migrations/001_ovqat_yozuvlari.sql)

## Handoff

S1 yakunlandi. Keyingi: S2 — to'liq ma'lumot modeli (profillar, ovqat_tarkibi), rasm ombori va sana tanlash.

---

*TaomLens · projectbuilder plugin bilan yaratilgan*
