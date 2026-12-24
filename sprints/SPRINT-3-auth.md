# SPRINT 3 — auth

**Maqsad:** Foydalanuvchi kirsin, profilini to'ldirsin va faqat o'z ma'lumotini ko'rsin.

**Savol:** Kim kirdi?

## Tasklar

- [x] Kirish sahifasi: Google orqali va Email + parol bilan (Supabase Auth)
- [x] Sessiya saqlanishi: sahifa yangilansa ham foydalanuvchi tizimda qoladi
- [x] Profil (onboarding) formasi: ism, rasm, bo'y, vazn, yosh, jins, faollik, maqsad
- [x] Kunlik kaloriya va BJU normasini hisoblash (Mifflin-St Jeor) va asosiy oynada ko'rsatish
- [x] Xavfsiz norma qoidalari: ayollar 1200, erkaklar 1500 kkal dan past emas; 18 yoshgacha ozish normasi yo'q
- [x] Rozilik oynasi: rasm va tana ma'lumotlari Google AI'ga yuborilishiga rozilik, qisqa maxfiylik eslatmasi
- [x] Himoyalangan sahifalar va ma'lumot himoyasi (RLS): har foydalanuvchi faqat o'z ovqatlari va rasmlarini ko'radi

## Qabul mezoni

- Yangi foydalanuvchi Google yoki Email bilan kirib, profilini to'ldiradi va kunlik normasini ko'radi
- Ikki xil akkauntda ovqat tarixi aralashmaydi
- Kirmagan odam asosiy sahifaga o'ta olmaydi

## Hisobot

- 2026-12-24: Supabase Auth (@supabase/ssr), proxy himoya, profil onboarding, xavfsiz Mifflin-St Jeor norma va RLS siyosatlari qo'shildi (proxy.ts, app/kirish/page.tsx, app/profil/page.tsx, lib/norma.ts, app/api/profil/route.ts)

## Handoff

S3 yakunlandi. Keyingi: S4 chuqurlik.

---

*TaomLens · projectbuilder plugin bilan yaratilgan*
