# DECISIONS — TaomLens

Format: `sana · qaror · sabab`

- 2026-12-23 · Stack: Next.js + Tailwind + next-intl + Supabase (baza, auth, ombor) + Gemini API + Vercel · yangi quruvchi, bitta til, bepul tariflar, relyatsion ma'lumot (STACK.md)
- 2026-12-23 · Arxitektura: bitta ilova · V1'da bitta mijoz (brauzer), mobil ilova v2'da
- 2026-12-23 · S5 — integratsiya, S6 — ishga tushirish · Gemini API ishonchliligi asosiy xavf; domen va monitoring kerak
- 2026-12-23 · Motor amal: kuzatish (kunlik yeyilgan va qolgan kaloriya) · asosiy o'q shu deb tanlandi
- 2026-12-23 · V1 chegaralari: to'lov/obuna, suv trekeri, mashqlar/qadamlar, admin roli, mobil ilova yo'q · V1 kichik va tez bo'lishi uchun
- 2026-12-23 · Faqat bitta rol — foydalanuvchi · V1 soddaligi
- 2026-12-23 · Kirish: Google yoki Email + parol · foydalanuvchi tanlovi
- 2026-12-23 · AI natijasi avval ko'rsatiladi, tahrirlanib "Saqlash" bilan saqlanadi · aniqlik ishonchi
- 2026-12-23 · Ovqatlar vaqt tartibidagi bitta ro'yxatda; oldingi kunlar kalendar orqali · foydalanuvchi tanlovi
- 2026-12-23 · Me'yor oshsa qizil ogohlantirish · foydalanuvchi tanlovi
- 2026-12-23 · V1 to'liq bepul, kunlik AI limiti yo'q · foydalanuvchi yig'ish
- 2026-12-23 · Interfeys Uz/Ru/En · foydalanuvchi tanlovi
- 2026-12-23 · Tibbiy/taxminiylik ogohlantirishi · AI o'zbek taomlarini noto'g'ri hisoblash xavfi
- 2026-12-23 · AI ishlamasa qo'lda kiritish zaxirasi · foydalanuvchi tanlovi

- 2026-12-23 · dizayn tizimi tasdiqlandi (Variant A: Yashil sokin) · ishonch va tinchlik, toza yuzalar
- 2026-12-23 · maket vositasi: prototip.html · Stitch MCP muhitda yo'q
- 2026-12-23 · Gemini 2.5 Flash bepul tarifi va maxfiylik · bepul tarif ~5-10 RPM, ~250-500 RPD (100 foydalanuvchi x 3 rasm = 300/kun chegarada); bepul tarifda ma'lumot Google tomonidan o'qitishda ishlatiladi, shuning uchun Gemini'ga faqat ovqat rasmi yuboriladi (ism/vazn/email yuborilmaydi) va rozilik olinadi; yuklama oshsa pullik tarifga o'tiladi
- 2026-12-24 · DESIGN.md: Yorug' va Qorong'i (Light/Dark) mavzu qo'shildi · foydalanuvchi so'rovi, barcha ekranlarda tungi ko'rish qulayligi

## OCHIQ SAVOLLAR

- V2 obuna modeli va Click/Payme shartlari — V2 bosqichida.
- AI API xarajatini cheklash limiti — S5/S6 natijalariga qarab, post-MVP.
- Veb → App Store / Google Play o'tish usuli — V2 bosqichida.
- AI o'zbek taomlari aniqligi — S5 integratsiya sprintida sinab ko'riladi.

---

*TaomLens · projectbuilder plugin bilan yaratilgan*


