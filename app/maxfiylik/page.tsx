"use client";

import Link from "next/link";
import { TilAlmashtirgich, useTil } from "@/components/TilProvider";

const MATN = {
  uz: {
    sarlavha: "Maxfiylik siyosati va shartlar",
    orqaga: "Orqaga",
    bolimlar: [
      {
        t: "1. Qanday ma'lumotlar saqlanadi",
        b: "TaomLens faqat xizmat ishlashi uchun zarur ma'lumotlarni saqlaydi: email, ism, bo'y, vazn, yosh, jins, faollik darajasi, maqsad hamda siz yuklagan ovqat yozuvlari va rasmlari. Barcha yozuvlar faqat sizning akkauntingizga bog'langan.",
      },
      {
        t: "2. Sun'iy intellekt (Google Gemini) orqali tahlil",
        b: "Ovqat rasmi kaloriya va BJU'ni taxminiy hisoblash uchun Google Gemini API xizmatiga yuboriladi. Ismingiz, emailingiz va tana ko'rsatkichlaringiz Gemini'ga yuborilmaydi.",
      },
      {
        t: "3. Tibbiy ogohlantirish",
        b: "TaomLens beradigan barcha kaloriya, BJU va kunlik norma raqamlari taxminiy bo'lib, tibbiy maslahat yoki tashxis hisoblanmaydi. Sog'liq bilan bog'liq qarorlar uchun shifokor yoki diyetolog bilan maslahatlashing.",
      },
      {
        t: "4. Ma'lumotlarni o'chirish",
        b: "Istalgan ovqat yozuvini ilova ichida o'chirishingiz mumkin. Akkaunt va barcha ma'lumotlarni to'liq o'chirish uchun loyiha egasiga murojaat qiling.",
      },
    ],
  },
  ru: {
    sarlavha: "Политика конфиденциальности и условия",
    orqaga: "Назад",
    bolimlar: [
      {
        t: "1. Какие данные хранятся",
        b: "TaomLens хранит только необходимые данные: email, имя, рост, вес, возраст, пол, уровень активности, цель, а также ваши записи и фото еды. Все данные доступны только вашему аккаунту.",
      },
      {
        t: "2. Анализ с помощью Google Gemini AI",
        b: "Фотографии блюд отправляются в Google Gemini API для ориентировочного расчёта калорий и БЖУ. Ваше имя, email и параметры тела в Gemini не передаются.",
      },
      {
        t: "3. Медицинское предупреждение",
        b: "Все расчёты калорий, БЖУ и дневной нормы являются ориентировочными и не являются медицинской рекомендацией. По вопросам здоровья обращайтесь к врачу.",
      },
      {
        t: "4. Удаление данных",
        b: "Вы можете удалить любую запись о еде внутри приложения. Для полного удаления аккаунта свяжитесь с владельцем сервиса.",
      },
    ],
  },
  en: {
    sarlavha: "Privacy Policy & Terms",
    orqaga: "Back",
    bolimlar: [
      {
        t: "1. Data we store",
        b: "TaomLens stores only the data needed to run the service: email, name, height, weight, age, gender, activity level, goal, and your meal logs and photos. All records are scoped strictly to your account.",
      },
      {
        t: "2. AI analysis (Google Gemini)",
        b: "Food photos are sent to Google Gemini API to estimate calories and macros. Your name, email, and body measurements are not sent to Gemini.",
      },
      {
        t: "3. Medical disclaimer",
        b: "All calorie, macro, and daily target values are estimates and do not constitute medical advice. Consult a doctor or dietitian for medical decisions.",
      },
      {
        t: "4. Data deletion",
        b: "You can delete any meal entry directly in the app. To delete your entire account and data, contact the project owner.",
      },
    ],
  },
} as const;

export default function MaxfiylikSahifa() {
  const { til } = useTil();
  const m = MATN[til];

  return (
    <main className="mx-auto w-full max-w-[480px] flex-1 px-4 py-6 flex flex-col gap-4">
      <header className="flex items-center justify-between">
        <Link href="/kirish" className="text-sm font-semibold text-asosiy">
          ← {m.orqaga}
        </Link>
        <TilAlmashtirgich />
      </header>

      <h1 className="font-sarlavha text-2xl font-bold">{m.sarlavha}</h1>

      <div className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-4">
        {m.bolimlar.map((b) => (
          <section key={b.t} className="flex flex-col gap-1">
            <h2 className="font-sarlavha text-base font-semibold">{b.t}</h2>
            <p className="text-sm text-matn-ikkinchi leading-relaxed">{b.b}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
