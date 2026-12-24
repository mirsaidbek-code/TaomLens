# Dizayn-TZ — TaomLens

Platforma: brauzer, kompyuter (1280px) va telefon (390px). Til: O'zbek / Rus / Ingliz (har ekran sarlavhasida til almashtirgich).

## 1. Kirish
**Vazifasi:** foydalanuvchi tizimga kiradi yoki ro'yxatdan o'tadi.
**Elementlar:** logotip va qisqa shior; "Google bilan davom etish" tugmasi; Email va parol maydonlari; "Kirish" tugmasi; "Ro'yxatdan o'tish" havolasi; til almashtirgich; rozilik va ogohlantirish matni (natija taxminiy, tibbiy maslahat emas).
**O'tishlar:** [Kirish] → Bosh oyna (profil to'ldirilgan bo'lsa) yoki Profil (birinchi marta); [Google bilan davom etish] → shu yo'l.

## 2. Profil (birinchi to'ldirish)
**Vazifasi:** kunlik kaloriya va BJU normasini hisoblash uchun ma'lumot yig'adi.
**Elementlar:** ism; profil rasmi; bo'y; vazn; yosh; jins; faollik darajasi; maqsad (ozish / semirish / saqlash); "Normani hisoblash" tugmasi; hisoblangan norma kartasi (kaloriya, oqsil, yog', uglevod).
**O'tishlar:** [Saqlash va davom etish] → Bosh oyna.

## 3. Bosh oyna (Bugun)
**Vazifasi:** bugungi norma, yeyilgan va qolgan kaloriyani ko'rsatadi — motor amal markazi.
**Elementlar:** sarlavha (sana va til almashtirgich); katta indikator "yeyilgan / norma / qolgan"; BJU progress qatorlari; bugungi ovqatlar ro'yxati (vaqt tartibida); asosiy tugma "Ovqat qo'shish"; pastki navigatsiya (Bugun, Kundalik, Profil).
**O'tishlar:** [Ovqat qo'shish] → Ovqat qo'shish; [ovqat qatori] → Natija va tahrirlash; [Kundalik] → Kundalik; [Profil] → Profil sozlamalari.

## 4. Ovqat qo'shish
**Vazifasi:** ovqat rasmini kamera yoki galereyadan tanlash.
**Elementlar:** "Rasmga olish" tugmasi; "Galereyadan tanlash" tugmasi; tanlangan rasm ko'rinishi; "Tahlil qilish" tugmasi; "Qo'lda kiritish" havolasi; maslahat matni (taom yaxshi yoritilgan bo'lsin).
**O'tishlar:** [Tahlil qilish] → Tahlil jarayoni → Natija va tahrirlash; [Qo'lda kiritish] → Qo'lda kiritish; [Orqaga] → Bosh oyna.

## 5. Natija va tahrirlash
**Vazifasi:** AI natijasini ko'rsatadi; foydalanuvchi tekshirib, tuzatib saqlaydi.
**Elementlar:** ovqat rasmi; taom nomi (tahrirlanadi); mahsulotlar ro'yxati va grammi (tahrirlanadi); jami kaloriya, oqsil, yog', uglevod (qayta hisoblanadi); ovqat vaqti; taxminiy natija ogohlantirishi; "Saqlash" va "O'chirish" tugmalari.
**O'tishlar:** [Saqlash] → Bosh oyna; [O'chirish] → Bosh oyna; [Orqaga] → Ovqat qo'shish yoki Bosh oyna.

## 6. Qo'lda kiritish
**Vazifasi:** AI ishlamaganda yoki foydalanuvchi xohlaganda ovqatni qo'lda yozish.
**Elementlar:** taom nomi; kaloriya; oqsil; yog'; uglevod; vaqt; "Saqlash" tugmasi.
**O'tishlar:** [Saqlash] → Bosh oyna; [Orqaga] → Ovqat qo'shish.

## 7. Kundalik (tarix)
**Vazifasi:** istalgan oldingi kunni ko'rish.
**Elementlar:** kalendar (sana tanlash); tanlangan kun jami kaloriya va BJU; ovqatlar ro'yxati; me'yor oshgan kunlar qizil belgi bilan.
**O'tishlar:** [ovqat qatori] → Natija va tahrirlash; [Bugun] → Bosh oyna.

## 8. Profil sozlamalari
**Vazifasi:** ma'lumot va maqsadni tahrirlash, til tanlash.
**Elementlar:** profil ma'lumotlari maydonlari; norma kartasi; til tanlash; "Saqlash" tugmasi; "Chiqish" tugmasi.
**O'tishlar:** [Saqlash] → Bosh oyna; [Chiqish] → Kirish.

## Holatlar

- **Bo'sh ro'yxat** — Bosh oyna va Kundalik: "Hali ovqat qo'shilmagan" va "Ovqat qo'shish" tugmasi.
- **Yuklanmoqda** — Ovqat qo'shish, tahlil paytida: indikator va "Taom tahlil qilinmoqda..." matni; Bosh oyna ma'lumot yuklanganda.
- **Xato** — Ovqat qo'shish: rasm emas / juda katta / AI ishlamayapti xabari va "Qo'lda kiritish" tugmasi; Kirish: noto'g'ri parol; tarmoq xatosi.
- **Me'yor oshdi** — Bosh oyna va Kundalik: qizil ogohlantirish va oshgan miqdor.
- **Taom topilmadi** — Natija: "Taomni aniqlay olmadik, nomini yozing" va tahrirlash maydoni.

---

*TaomLens · projectbuilder plugin bilan yaratilgan*
