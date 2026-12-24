# PRD — TaomLens

## 1. G'oya bir jumlada

Vazn tashlamoqchi yoki vazn to'plamoqchi bo'lgan odamlar uchun taomlarni qo'lda hisoblash va xorijiy ilovalarda o'zbek milliy taomlari yo'qligi muammosini hal qiladigan, ovqat rasmidan AI orqali kaloriya hamda BJU (oqsil, yog', uglevod) ni aniqlab, bo'y-vazn va maqsadga qarab kunlik me'yorni hisoblab beradigan ilova.

## 2. Muammo va auditoriya

- **Auditoriya:** vazn tashlash yoki vazn to'plash maqsadida ovqatlanishini nazorat qilmoqchi bo'lgan, kundalik o'zbek va oddiy taomlarni yeydigan foydalanuvchilar.
- **Muammo:** har bir mahsulotni qo'lda qidirib gramm-gramm hisoblash ko'p vaqt oladi; xorijiy ilovalar o'zbek milliy taomlarini tanimaydi va o'zbek tilida emas.
- **Birinchi foydalanuvchilar:** tanishlar, Telegram va Instagram obunachilar.
- **Muvaffaqiyat mezoni (3 oy):** har kuni ovqat rasmga oladigan faol foydalanuvchilar soni.

## 3. Motor amal

> **Kuzatish** — foydalanuvchi har kuni yegan ovqatini rasmga olib, kunlik yeyilgan va qolgan kaloriyani kuzatib boradi.

Ovqat rasmini AI tahlili va bo'y-vazn kalkulyatori shu asosiy amalga xizmat qiladi.

## 4. Rollar va huquqlar

| Rol | Ko'radi | Qila oladi |
|-----|---------|------------|
| Foydalanuvchi | O'z profili, kunlik norma, yeyilgan/qolgan kaloriya, o'z ovqat tarixi | Ro'yxatdan o'tish, profilni tahrirlash, ovqat rasmini yuklash, AI natijasini tahrirlab saqlash, qo'lda ovqat kiritish, o'chirish, oldingi kunlarni ko'rish |

V1'da boshqa rol (admin, diyetolog) yo'q.

## 5. Asosiy oqim

1. Foydalanuvchi Google yoki Email + parol orqali kiradi.
2. Bo'y, vazn, yosh, jins, faollik darajasi va maqsadini (ozish / semirish / saqlash) kiritadi — kunlik kaloriya va BJU normasi hisoblanadi.
3. Asosiy oynada bugungi norma, yeyilgan va qolgan kaloriyani ko'radi.
4. Ovqatni rasmga oladi yoki galereyadan yuklaydi.
5. AI rasmni tahlil qilib taom nomi, gramm, kaloriya, oqsil, yog' va uglevodni chiqaradi.
6. Foydalanuvchi natijani ko'radi, kerak bo'lsa taom nomi, gramm yoki kaloriyani qo'lda tuzatadi va "Saqlash" bosadi.
7. Ovqat kundalikka vaqt tartibida qo'shiladi, kunlik balans yangilanadi. Me'yordan oshsa — qizil ogohlantirish va qancha oshgani ko'rsatiladi.

## 6. Funksiyalar (v1)

1. **Profil va kunlik norma kalkulyatori** — bo'y, vazn, yosh, jins, faollik va maqsad asosida kunlik kaloriya va BJU me'yori.
2. **Ovqat rasmini AI tahlili** — rasmdan taom, gramm, kaloriya va BJU; natijani qo'lda tahrirlash; AI ishlamasa qo'lda kiritish.
3. **Kunlik kundalik va balans** — vaqt tartibidagi ro'yxat, yeyilgan/qolgan kaloriya, sana tanlab oldingi kunlarni ko'rish, me'yor oshganda ogohlantirish.

Qo'shimcha: interfeys O'zbek (lotin), Rus va Ingliz tillarida; tibbiy maslahat emasligi va natija taxminiy ekani haqida ogohlantirish.

## 7. Ma'lumot modeli

- **profillar** — foydalanuvchi ma'lumoti: ism, rasm, bo'y, vazn, yosh, jins, faollik, maqsad, kunlik norma.
- **ovqat_yozuvlari** — kundalikdagi bitta ovqat: nomi, vaqti, kaloriya, BJU, rasm havolasi.
- **ovqat_tarkibi** — AI aniqlagan ovqat ichidagi mahsulotlar va ularning grammi (ovqat yozuviga bog'langan).

## 8. Qoidalar

- **Narx:** V1 to'liq bepul; to'lov va obuna yo'q (v2).
- **Limit:** hozircha kunlik AI rasm tahlili soniga cheklov yo'q.
- **Me'yor oshishi:** qizil rangda ogohlantirish, oshgan miqdor ko'rsatiladi.
- **Maxfiylik:** email, bo'y-vazn, ovqat tarixi va rasmlar maxfiy; foydalanuvchi faqat o'zinikini ko'radi.
- **Ogohlantirish:** hisob taxminiy, tibbiy maslahat emas.
- **Xavfsiz norma:** ozish normasi ayollar uchun 1200 kkal, erkaklar uchun 1500 kkal dan past bo'lmaydi; 18 yoshdan kichiklarga ozish normasi berilmaydi.
- **Maxfiylik:** rasm va tana ma'lumotlari Gemini'ga yuborilishidan oldin foydalanuvchi rozilik beradi (S3'dan oldin).
- **Holatlar zanjiri:** ovqat yozuvi uchun murakkab holat yo'q — AI natijasi (ko'rib chiqilmoqda) → saqlandi.

## 9. Platforma va sharoit

- **Qayerda:** V1 brauzerda (mobil va kompyuterga mos veb-sayt); keyinchalik App Store / Google Play.
- **Kim quradi:** yakkaxon, AI yordamida, dasturlashda yangi.
- **Yuklama (1-yil):** yuztagacha foydalanuvchi.
- **Byudjet:** imkon qadar bepul tariflar.
- **Tashqi xizmatlar:** AI rasm tahlili va Google orqali kirish.

## 10. Ochiq savollar

- V2'da obuna modeli va mahalliy to'lov tizimi (Click/Payme) — V2 bosqichida.
- Foydalanuvchi soni oshganda AI API xarajatini cheklash limiti — post-MVP, S5/S6 natijalariga qarab.
- Veb-saytdan App Store / Google Play ilovasiga o'tish usuli — V2 bosqichida.
- AI o'zbek taomlarini qanchalik aniq hisoblashi — S5 integratsiya sprintida sinab ko'riladi.
- Vazn tarixi va normani vazn o'zgarganda qayta hisoblash — S4 yoki v2, tanlov kerak.
- Maqsadli vazn va ozish tezligi — v2.
- Gemini bepul tarifida ma'lumot Google tomonidan ishlatilishi — S1'da shartlarni o'qib tekshirish.
- Rus va ingliz tillari V1'da kerakmi yoki faqat o'zbek — S4'dan oldin hal qilinadi.
- Matn bilan AI kiritish (birinchi TZ'da bor edi) — v2.

## 11. V1'ga kirmaydiganlar

- Pullik obuna va to'lovlar (Click/Payme)
- Suv ichish trekeri
- Jismoniy mashqlar va qadamlar hisobi
- Admin yoki diyetolog roli
- Mobil ilova (App Store / Google Play)

---

*TaomLens · projectbuilder plugin bilan yaratilgan*
