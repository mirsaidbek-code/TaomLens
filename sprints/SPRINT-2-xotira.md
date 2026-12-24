# SPRINT 2 — xotira

**Maqsad:** Ma'lumot modeli to'lsin va mahsulot ovqat tarixini jiddiy eslab qolsin.

**Savol:** Eslab qoladimi?

## Tasklar

- [x] `profillar` jadvali: bo'y, vazn, yosh, jins, faollik, maqsad, kunlik norma (migratsiya bilan)
- [x] `ovqat_tarkibi` jadvali: ovqat ichidagi mahsulotlar va gramm, `ovqat_yozuvlari`ga bog'langan; S1 yozuvlari omon qoladi
- [x] Ovqat rasmlarini Supabase Storage'ga saqlash va ro'yxatda ko'rsatish
- [x] Kundalik ro'yxati sana bo'yicha: kalendar orqali oldingi kunni tanlash
- [x] Bugungi yeyilgan jami kaloriya va BJU yig'indisi ko'rsatiladi

## Qabul mezoni

- Saqlangan ovqat rasmi bilan birga ro'yxatda ko'rinadi
- Kalendardan boshqa kun tanlansa, o'sha kunning ovqatlari chiqadi
- Sahifa yangilansa ham barcha yozuvlar joyida

## Hisobot

- 2026-12-24: To'liq DB migratsiyasi, shaxsiy Storage ombori, kundalik sana tanlash va BJU yig'indisi qo'shildi (supabase/migrations/002_profillar_va_tarkib.sql, app/api/ovqat/route.ts, app/kundalik/page.tsx)

## Handoff

S2 yakunlandi. Keyingi: S3 auth va profil.

---

*TaomLens · projectbuilder plugin bilan yaratilgan*
