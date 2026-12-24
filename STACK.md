# STACK — TaomLens

Bu stack loyihaning grill javoblariga qarab tavsiya qilingan va 2026-12-23da tasdiqlangan.
O'zgartirish kerak bo'lsa — avval DECISIONS.md'ga sababi bilan yozing.

## Loyiha talablari (stackni nima belgiladi)

- Platforma — V1 faqat brauzerda (mobil va kompyuterga mos veb-sayt)
- Quruvchi — yakkaxon, AI yordamida, dasturlashda yangi
- Yuklama — yuztagacha foydalanuvchi (1-yil)
- Byudjet — imkon qadar bepul tariflar
- Kirish — Google yoki Email + parol
- Fayllar — ovqat va profil rasmlari, maxfiy
- Ma'lumot — foydalanuvchi, ovqat yozuvlari, kunlar bo'yicha tarix (bog'langan, relyatsion)
- Tillar — O'zbek, Rus, Ingliz
- Tashqi xizmat — faqat AI rasm tahlili va Google orqali kirish

## Stack

| Qatlam | Texnologiya | Nega aynan shu |
|--------|-------------|----------------|
| Frontend + Backend | Next.js (TypeScript, App Router) | Dasturlashda yangi, AI bilan quriladi: front va back bitta tilda, hujjat va misollar ko'p. V1 faqat brauzerda. |
| Dizayn/UI | Tailwind CSS | Mobil va kompyuterga mos sahifa tez quriladi. |
| Ko'p tillilik | next-intl | Uz/Ru/En uch til talab qilingan. |
| Ma'lumotlar bazasi | Supabase (PostgreSQL) | Foydalanuvchi, ovqat va sana bo'yicha tarix — bog'langan ma'lumot; bepul tarif byudjetga mos. |
| Autentifikatsiya | Supabase Auth | Google va Email + parol tayyor; alohida xizmat sozlash shart emas. |
| Fayl ombori | Supabase Storage | Ovqat va profil rasmlari, maxfiy (shaxsiy omborxona). |
| AI rasm tahlili | Google Gemini API | Yagona tashqi xizmat; rasmdan taom, gramm, kaloriya va BJU. Bepul tarif limiti taxminiy, tekshirish kerak. |
| Hosting va deploy | Vercel | Next.js uchun eng sodda deploy; bepul tarif limiti tekshirish kerak. |

## Arxitektura

Bitta ilova — V1'da bitta mijoz (brauzer), shuning uchun alohida backend kerak emas. Mobil ilova rejalashtirilganda (v2) API yo'llari ajratib olinadi.

## Ko'rib chiqilgan muqobillar

| Muqobil | Nega tanlanmadi |
|---------|-----------------|
| Django + React | Ikki til va ikki loyiha — yangi quruvchi uchun og'ir. |
| Firebase | Kunlik/tarixiy hisobotlar uchun SQL (Supabase) qulayroq. |

## Nima QO'SHILMAYDI (v1)

- Alohida backend / mikroservis — bitta mijoz va 100 foydalanuvchi uchun ortiqcha.
- To'lov tizimi (Click/Payme) — v2'da.
- Mobil ilova (React Native va h.k.) — V1 faqat brauzerda.
- Kesh, navbat (queue) — yuklama kichik.

## Ishga tushirish (lokal)

- Node.js
- Git
- Kod muharriri (Antigravity)
- Supabase akkaunti
- Google AI Studio akkaunti (Gemini API kaliti)
- Vercel akkaunti (deploy uchun)

---

*TaomLens · projectbuilder plugin bilan yaratilgan*
