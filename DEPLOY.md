# TaomLens — Ishga tushirish qo'llanmasi (Deploy)

## 1. Supabase sozlash
1. `supabase.com` da yangi loyiha yarating.
2. **SQL Editor** ga kirib, quyidagi 3 ta faylni ketma-ket ishga tushiring:
   - `supabase/migrations/001_ovqat_yozuvlari.sql`
   - `supabase/migrations/002_profillar_va_tarkib.sql`
   - `supabase/migrations/003_analitika_va_xatolar.sql`
3. **Authentication → Providers → Google** ni yoqing (Client ID va Secret kiriting).
4. **Authentication → URL Configuration**:
   - Site URL: `https://sizning-domeningiz.uz` (yoki Vercel URL)
   - Redirect URLs: `https://sizning-domeningiz.uz/auth/callback` va `http://localhost:3000/auth/callback`

## 2. Vercel'ga chiqarish
1. Loyihani GitHub'ga yuklang va `vercel.com` da import qiling.
2. **Environment Variables** bo'limiga qo'shing:
   - `GEMINI_API_KEY` — Google AI Studio'dan
   - `NEXT_PUBLIC_SUPABASE_URL` — Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon/public key
   - `SUPABASE_SERVICE_ROLE_KEY` — Supabase service_role key
3. **Deploy** bosing. Tayyor bo'lgach **Settings → Domains** orqali o'z domeningizni ulang.

## 3. Monitoring va kunlik statistika
- **Kunlik faol foydalanuvchilar (muvaffaqiyat mezoni):** Supabase SQL Editor'da:
  ```sql
  select * from kunlik_statistika limit 30;
  ```
- **Jonli xatolar:** Vercel → **Logs** hamda Supabase'da:
  ```sql
  select vaqt, tafsilot from analitika_hodisalar where hodisa = 'xato' order by vaqt desc limit 50;
  ```

## 4. Ma'lumotlar zaxira nusxasi (Backup)
- Supabase **Pro** tarifida avtomatik kunlik zaxira nusxa ishlaydi.
- **Bepul** tarifda haftasiga 1 marta terminaldan zaxira oling:
  ```bash
  supabase db dump -f backup.sql
  ```

---

*TaomLens · projectbuilder plugin bilan yaratilgan*
