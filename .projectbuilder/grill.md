# Grill xulosasi — TaomLens

- **Sana:** 2026-12-23
- **Fokuslangan g'oya:** Vazn tashlamoqchi yoki vazn to'plamoqchi bo'lgan odamlar uchun taomlarni qo'lda hisoblash va xorijiy ilovalarda o'zbek milliy taomlari yo'qligi muammosini hal qiladigan, ovqat rasmidan AI orqali kaloriya hamda BJU (oqsil, yog', uglevod) ni aniqlab, bo'y-vazn va maqsadga qarab kunlik me'yorni hisoblab beradigan ilova.

## 1. Mahsulot mohiyati
- Asosiy o'q (motor amal): kunlik yeyilgan va qolgan kaloriyani kuzatish (ovqat rasmini AI tahlili va bo'y-vazn kalkulyatori shu o'qqa xizmat qiladi).
- Auditoriya: vazn tashlamoqchi yoki vazn to'plamoqchi bo'lgan foydalanuvchilar.
- Asosiy farq: qo'lda grammma-gramm kiritish o'rniga rasm orqali tezkor hisoblash hamda o'zbek milliy taomlari va o'zbek tili (shuningdek rus/ingliz tillari) qo'llab-quvvatlovi.
- Muvaffaqiyat mezoni (3 oy): har kuni ovqat rasmga oladigan faol foydalanuvchilar soni.
- Birinchi 10 ta foydalanuvchi manbai: tanishlar, Telegram va Instagram obunachilar.

## 2. Foydalanuvchilar va rollar
- Rollar: faqat bitta rol — oddiy foydalanuvchi (V1'da admin yoki diyetolog roli yo'q).
- Ro'yxatdan o'tish va kirish: Google akkaunt yoki Email + parol.
- Profil ma'lumotlari: ism, profil rasmi, bo'y, vazn, yosh, jins, jismoniy faollik darajasi va maqsad (ozish / semirish / vaznni saqlash).

## 3. Asosiy oqim
- 6 qadamli oqim: Google/Email kirish -> profil (bo'y, vazn, yosh, jins, faollik, maqsad) -> kunlik kaloriya va BJU normasi -> asosiy oyna (norma / yeyilgan / qolgan) -> ovqatni rasmga olish yoki yuklash -> AI tahlili -> tekshirish/tahrirlash -> kundalikka saqlash.
- Saqlash tartibi: foydalanuvchi avval AI natijasini ko'radi, kerak bo'lsa porsiya, taom nomi, gramm yoki kaloriyani qo'lda tuzatib "Saqlash" bosadi.
- Kundalik ko'rinishi: ovqatlar vaqt tartibida bitta umumiy ro'yxatda ko'rinadi (08:30, 13:15...).
- Tarix: sana/kalendar tanlash orqali istalgan oldingi kunning ovqatlarini ko'rish mumkin.
- Me'yor oshishi: kunlik kaloriyadan oshib ketsa qizil rangda ogohlantirish va qancha kaloriya oshgani ko'rsatiladi.

## 4. Pul va qoidalar
- Model: V1 to'liq bepul (foydalanuvchi yig'ish maqsadida).
- Cheklovlar: hozircha bitta foydalanuvchi uchun kunlik AI rasm tahlili soniga cheklov qo'yilmaydi.
- To'lovlar: V1'da to'lov yo'q, keyingi versiyada (v2) qo'shiladi.

## 5. Chegaralar va xavflar
- V1'ga kirmaydi: pullik obuna va to'lovlar (Click/Payme), suv ichish trekeri, jismoniy mashqlar va qadamlar hisobi.
- Eng katta xavf: AI o'zbek milliy taomlarini noto'g'ri hisoblab foydalanuvchi ishonchini yo'qotishi.
- Ogohlantirish: tibbiy maslahat emasligi va kaloriya hisobi taxminiy ekani haqida aniq ogohlantirish bo'ladi.
- Maxfiy ma'lumotlar: email, vazn/bo'y ko'rsatkichlari va barcha ovqatlanish tarixi hamda yuklangan rasmlar.
- Zaxira yo'l: AI xizmati vaqtincha ishlamay qolsa, foydalanuvchi ovqat nomi, kaloriya va BJU'ni qo'lda kiritib saqlay oladi.

## 6. Platforma va sharoit
- Platforma: V1 brauzerda (mobil va kompyuterga mos veb-sayt); keyinchalik App Store va Google Play'ga mobil ilova sifatida chiqarish rejasi bor.
- Quruvchi: yakkaxon, AI yordamida (dasturlashda yangi).
- Kutilayotgan yuklama (1-yil): yuztagacha foydalanuvchi (0–100 kishi).
- Byudjet: imkon qadar bepul tariflarda.
- Tashqi xizmatlar: faqat AI rasm tahlili va Google orqali kirish.
- Tillar (V1): O'zbek (lotin), Rus va Ingliz tillari.

## OCHIQ SAVOLLAR (keyin hal qilamiz)
- V2'da obuna modeli va mahalliy to'lov tizimi (Click/Payme) shartlari — S5/V2 bosqichida.
- Foydalanuvchi soni oshganda AI API xarajatini nazorat qilish uchun kunlik limit kiritish — foydalanuvchilar soni o'sganda (post-MVP).
- Veb-saytdan mobil ilovaga (App Store / Google Play) o'tish strategiyasi (PWA / wrapper / native) — V2 bosqichida.
