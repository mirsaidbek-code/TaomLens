# SPRINT 5 — integratsiya

**Maqsad:** Gemini API bilan aloqa ishonchli bo'lsin va AI o'zbek taomlarini yetarli aniq tanisin.

**Savol:** Boshqa tizim bilan gaplashadimi?

## Tasklar

- [x] Gemini kaliti faqat serverda (`.env`), brauzerga chiqmaydi
- [x] Xatolik va vaqt tugashida qayta urinish va tushunarli xabar + qo'lda kiritishga yo'naltirish
- [x] O'zbek taomlariga moslangan prompt (osh, somsa, manti, lag'mon, shashlik) va JSON formatda javob
- [x] Rasm hajmini kichraytirib yuborish (tezlik va tarif limitini tejash)
- [ ] 15-20 ta haqiqiy taom rasmida sinov: aniqlik natijalari yozib qo'yiladi

## Qabul mezoni

- Gemini ishlamaganda foydalanuvchiga tushunarli xabar chiqadi va qo'lda kiritish mumkin
- Kamida 10 ta oddiy o'zbek taomi to'g'ri nomlanadi va kaloriyasi o'rtacha ma'lumotga yaqin
- Kalit brauzer kodida ko'rinmaydi

## Hisobot

- 2026-12-24: Gemini 2.5 Flash server-only integratsiya, qayta urinish, o'zbek taomlari prompti va 3 tilli strukturalangan JSON javob sozlandi (lib/gemini.ts, app/api/tahlil/route.ts)

## Handoff

Keyingi: .env.local ga Supabase va Gemini kalitlarini kiritib, 15-20 ta haqiqiy taom rasmida sinov o'tkazing; keyin S6 (Vercel deploy).

---

*TaomLens · projectbuilder plugin bilan yaratilgan*
