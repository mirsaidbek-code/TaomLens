# DESIGN — TaomLens

Bu fayl loyihaning doimiy dizayn tizimi. Har yangi ekran va komponent shu qoidalar
bilan quriladi. O'zgartirish — avval DECISIONS.md'ga sababi bilan yoziladi.

## Taassurot
Ishonchli va tinch, lekin sovuq emas. Foydalanuvchi AI natijasiga ishonishi va ilovani har kuni ochishdan zerikmasligi kerak. Toza yuzalar, yumshoq yashil, kam bezak.

## Ranglar
| Token | Hex | Vazifasi |
|-------|-----|----------|
| fon | #F7FAF5 | asosiy fon |
| sirt | #FFFFFF | karta va panel foni |
| matn | #1B2A22 | asosiy matn |
| matn-ikkinchi | #5B6B62 | izoh va yordamchi matn |
| asosiy | #2E7D4F | asosiy tugma, faol holat, progress |
| urg'u | #F2A33A | ajratib ko'rsatish (yog' va ogohlantirish belgisi) |
| muvaffaqiyat | #2E7D4F | tasdiq, bajarildi |
| xato | #C62828 | xato va me'yor oshdi |
| chegara | #DDE6DE | chiziq va ajratgich |

Matn ustidagi kontrast: matn/fon va asosiy tugma ustidagi oq matn kamida 4.5:1.

## Shriftlar
- Sarlavha: Manrope, Matn: Inter (zaxira: system-ui, sans-serif)
- O'lchamlar zinapoyasi (px): 32 (katta raqam: qolgan kaloriya) / 24 (ekran sarlavhasi) / 18 (karta sarlavhasi) / 16 (asosiy matn va tugma) / 14 (izoh, BJU yorlig'i)

## O'lchamlar
- Bo'shliq qadami: 4px: 4 / 8 / 12 / 16 / 24 / 32
- Burchak radiusi: kichik 12, o'rta 16, katta 24
- Soya: juda yengil (karta uchun, 0 1px 3px rgba(27,42,34,.08)); boshqa soya yo'q
- Platforma: ikkalasi — telefon 390px va keng ekran 1280px (kontent markazda, eng ko'pi 480px)

## Komponentlar
- **Tugma** — asosiy (yashil, oq matn), ikkinchi darajali (oq, yashil chegara); balandligi 48px; holatlar: oddiy, bosilgan (to'qroq), o'chirilgan (xira), yuklanmoqda (indikator)
- **Input** — 48px balandlik, chegara; holatlar: oddiy, fokus (yashil chegara), xato (qizil chegara va matn), o'chirilgan
- **Karta** — oq sirt, radius 16, yengil soya, ichki bo'shliq 16
- **Ro'yxat qatori** — chapda ovqat rasmi (48px yumaloq), o'rtada nom va vaqt, o'ngda kaloriya; ajratgich chiziq
- **Progress** — yo'g'on chiziq (10px) yoki doira; me'yor oshsa xato rangiga o'tadi
- **Sarlavha va navigatsiya** — yuqorida ekran nomi va til almashtirgich; pastda 3 bo'limli navigatsiya (Bugun, Kundalik, Profil), faol bo'lim yashil
- **Holatlar** — bo'sh ro'yxat (sokin matn va tugma), yuklanmoqda (indikator va matn), xato (qizil izoh va qayta urinish yoki qo'lda kiritish)

## Ekran qoidalari
- Tuzilish: yuqorida sarlavha, o'rtada kontent, pastda asosiy tugma yoki navigatsiya
- Bir ekranda bitta asosiy amal
- Me'yor oshganda faqat shu ma'lumot xato rangida (butun ekran emas)
- Kaloriya raqami har doim eng katta va eng ko'zga tashlanadigan element

## Matn ohangi
- Do'stona va qisqa; murojaat: siz; qisqa jumlalar
- Misol: tugma "Ovqat qo'shish", xato "Taomni aniqlay olmadik. Nomini o'zingiz yozing."
- Taxminiylik ogohlantirishi: "Natija taxminiy. Bu tibbiy maslahat emas."

## Maket
- Vosita: prototip.html (Stitch MCP muhitda yo'q)
- Manzil: prototip.html (loyiha ildizida)

---

*TaomLens · projectbuilder plugin bilan yaratilgan*
