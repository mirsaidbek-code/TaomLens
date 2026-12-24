export type Til = "uz" | "ru" | "en";

export type Lugat = {
  shior: string;
  kirish: string;
  royxatdanOtish: string;
  googleKirish: string;
  email: string;
  parol: string;
  chiqish: string;
  bugun: string;
  kundalik: string;
  profil: string;
  yeyilgan: string;
  qolgan: string;
  norma: string;
  oshdi: string;
  kkal: string;
  oqsil: string;
  yog: string;
  uglevod: string;
  gramm: string;
  ovqatQoshish: string;
  rasmTanlash: string;
  rasmOlish: string;
  tahlilQilish: string;
  tahlilJarayoni: string;
  qoldaKiritish: string;
  saqlash: string;
  saqlanmoqda: string;
  ochirish: string;
  orqaga: string;
  tahrirlash: string;
  bugungiOvqatlar: string;
  boshRoyxat: string;
  yuklanmoqda: string;
  taomNomi: string;
  tarkib: string;
  porsiya: string;
  vaqt: string;
  ism: string;
  boy: string;
  vazn: string;
  yosh: string;
  jins: string;
  ayol: string;
  erkak: string;
  faollik: string;
  faollikKam: string;
  faollikYengil: string;
  faollikOrtacha: string;
  faollikFaol: string;
  faollikJuda: string;
  maqsad: string;
  maqsadOzish: string;
  maqsadSaqlash: string;
  maqsadSemirish: string;
  kunlikNorma: string;
  saqlashDavom: string;
  taxminiyOgoh: string;
  rozilikMatn: string;
  rozilikTalab: string;
  yoshOgoh: string;
  pastkiChegaraOgoh: string;
  taomTopilmadi: string;
  aiXato: string;
  qaytaUrinish: string;
  tilNomi: string;
  maslahatRasm: string;
  sanaTanlang: string;
  aiHisoblash: string;
  hisoblanmoqda: string;
  maxfiylikSiyosati: string;
  maqsadVazn: string;
  taxminiyMuddat: string;
  hafta: string;
  maqsadVaznOgohOzish: string;
  maqsadVaznOgohSemirish: string;
};

export const LUGAT: Record<Til, Lugat> = {
  uz: {
    shior: "Ovqatni rasmga oling — kaloriya va BJU'ni AI hisoblab beradi.",
    kirish: "Kirish",
    royxatdanOtish: "Ro'yxatdan o'tish",
    googleKirish: "Google bilan davom etish",
    email: "Email",
    parol: "Parol",
    chiqish: "Chiqish",
    bugun: "Bugun",
    kundalik: "Kundalik",
    profil: "Profil",
    yeyilgan: "Yeyilgan",
    qolgan: "Qolgan",
    norma: "Norma",
    oshdi: "Me'yordan oshdi",
    kkal: "kkal",
    oqsil: "Oqsil",
    yog: "Yog'",
    uglevod: "Uglevod",
    gramm: "g",
    ovqatQoshish: "Ovqat qo'shish",
    rasmTanlash: "Galereyadan tanlash",
    rasmOlish: "Rasmga olish",
    tahlilQilish: "Tahlil qilish",
    tahlilJarayoni: "Taom tahlil qilinmoqda...",
    qoldaKiritish: "Qo'lda kiritish",
    saqlash: "Saqlash",
    saqlanmoqda: "Saqlanmoqda...",
    ochirish: "O'chirish",
    orqaga: "Orqaga",
    tahrirlash: "Tahrirlash",
    bugungiOvqatlar: "Bugungi ovqatlar",
    boshRoyxat: "Hali ovqat qo'shilmagan. Birinchi ovqatni rasmga oling.",
    yuklanmoqda: "Yuklanmoqda...",
    taomNomi: "Taom nomi",
    tarkib: "Tarkibiy qismlar",
    porsiya: "Porsiya",
    vaqt: "Vaqt",
    ism: "Ism",
    boy: "Bo'y (sm)",
    vazn: "Vazn (kg)",
    yosh: "Yosh",
    jins: "Jins",
    ayol: "Ayol",
    erkak: "Erkak",
    faollik: "Jismoniy faollik",
    faollikKam: "Kam harakat",
    faollikYengil: "Yengil (1–3 kun/hafta)",
    faollikOrtacha: "O'rtacha (3–5 kun/hafta)",
    faollikFaol: "Faol (6–7 kun/hafta)",
    faollikJuda: "Juda faol",
    maqsad: "Maqsad",
    maqsadOzish: "Ozish",
    maqsadSaqlash: "Vaznni saqlash",
    maqsadSemirish: "Vazn olish",
    kunlikNorma: "Kunlik norma",
    saqlashDavom: "Saqlash va davom etish",
    taxminiyOgoh: "Natija taxminiy. Bu tibbiy maslahat emas.",
    rozilikMatn:
      "Ovqat rasmlari kaloriyani aniqlash uchun Google Gemini AI xizmatiga yuborilishiga roziman.",
    rozilikTalab: "Davom etish uchun rozilik belgisini qo'ying.",
    yoshOgoh:
      "18 yoshdan kichiklar uchun ozish defitsiti qo'llanilmaydi — vaznni saqlash normasi ko'rsatildi.",
    pastkiChegaraOgoh:
      "Xavfsizlik uchun kunlik norma minimal chegaradan pastga tushirilmadi.",
    taomTopilmadi: "Taomni aniqlay olmadik. Nomini o'zingiz yozing.",
    aiXato:
      "AI hozir ishlamayapti. Qayta urinib ko'ring yoki ovqatni qo'lda kiriting.",
    qaytaUrinish: "Qayta urinish",
    tilNomi: "Til",
    maslahatRasm: "Taom yaxshi yoritilgan va to'liq ko'rinsin.",
    sanaTanlang: "Sanani tanlang",
    aiHisoblash: "Kaloriyani hisoblash (AI)",
    hisoblanmoqda: "Hisoblanmoqda...",
    maxfiylikSiyosati: "Maxfiylik siyosati",
    maqsadVazn: "Maqsadli vazn (kg)",
    taxminiyMuddat: "Taxminiy muddat",
    hafta: "hafta",
    maqsadVaznOgohOzish: "Ozish uchun maqsadli vazn hozirgi vazndan kichik bo'lishi kerak.",
    maqsadVaznOgohSemirish: "Vazn olish uchun maqsadli vazn hozirgi vazndan katta bo'lishi kerak.",
  },
  ru: {
    shior: "Сфотографируйте еду — ИИ посчитает калории и БЖУ.",
    kirish: "Войти",
    royxatdanOtish: "Регистрация",
    googleKirish: "Войти через Google",
    email: "Email",
    parol: "Пароль",
    chiqish: "Выйти",
    bugun: "Сегодня",
    kundalik: "Дневник",
    profil: "Профиль",
    yeyilgan: "Съедено",
    qolgan: "Осталось",
    norma: "Норма",
    oshdi: "Превышение нормы",
    kkal: "ккал",
    oqsil: "Белки",
    yog: "Жиры",
    uglevod: "Углеводы",
    gramm: "г",
    ovqatQoshish: "Добавить еду",
    rasmTanlash: "Из галереи",
    rasmOlish: "Сделать фото",
    tahlilQilish: "Анализировать",
    tahlilJarayoni: "Анализируем блюдо...",
    qoldaKiritish: "Ввести вручную",
    saqlash: "Сохранить",
    saqlanmoqda: "Сохранение...",
    ochirish: "Удалить",
    orqaga: "Назад",
    tahrirlash: "Изменить",
    bugungiOvqatlar: "Приёмы пищи сегодня",
    boshRoyxat: "Ещё нет записей. Сфотографируйте первый приём пищи.",
    yuklanmoqda: "Загрузка...",
    taomNomi: "Название блюда",
    tarkib: "Ингредиенты",
    porsiya: "Порция",
    vaqt: "Время",
    ism: "Имя",
    boy: "Рост (см)",
    vazn: "Вес (кг)",
    yosh: "Возраст",
    jins: "Пол",
    ayol: "Женский",
    erkak: "Мужской",
    faollik: "Активность",
    faollikKam: "Минимальная",
    faollikYengil: "Лёгкая (1–3 р/нед)",
    faollikOrtacha: "Средняя (3–5 р/нед)",
    faollikFaol: "Высокая (6–7 р/нед)",
    faollikJuda: "Очень высокая",
    maqsad: "Цель",
    maqsadOzish: "Похудеть",
    maqsadSaqlash: "Поддерживать вес",
    maqsadSemirish: "Набрать вес",
    kunlikNorma: "Дневная норма",
    saqlashDavom: "Сохранить и продолжить",
    taxminiyOgoh: "Расчёт ориентировочный. Не является медицинской рекомендацией.",
    rozilikMatn:
      "Я согласен на отправку фото еды в Google Gemini AI для расчёта калорий.",
    rozilikTalab: "Пожалуйста, подтвердите согласие для продолжения.",
    yoshOgoh:
      "Для пользователей младше 18 лет дефицит калорий не применяется — показана норма поддержания.",
    pastkiChegaraOgoh:
      "В целях безопасности норма не снижается ниже минимального порога.",
    taomTopilmadi: "Не удалось распознать блюдо. Введите название вручную.",
    aiXato:
      "ИИ сейчас недоступен. Попробуйте снова или введите блюдо вручную.",
    qaytaUrinish: "Повторить",
    tilNomi: "Язык",
    maslahatRasm: "Сделайте чёткое фото при хорошем освещении.",
    sanaTanlang: "Выберите дату",
    aiHisoblash: "Рассчитать калории (ИИ)",
    hisoblanmoqda: "Расчёт...",
    maxfiylikSiyosati: "Политика конфиденциальности",
    maqsadVazn: "Целевой вес (кг)",
    taxminiyMuddat: "Примерный срок",
    hafta: "нед.",
    maqsadVaznOgohOzish: "Для похудения целевой вес должен быть меньше текущего.",
    maqsadVaznOgohSemirish: "Для набора массы целевой вес должен быть больше текущего.",
  },
  en: {
    shior: "Snap a photo of your meal — AI calculates calories and macros.",
    kirish: "Sign in",
    royxatdanOtish: "Sign up",
    googleKirish: "Continue with Google",
    email: "Email",
    parol: "Password",
    chiqish: "Sign out",
    bugun: "Today",
    kundalik: "History",
    profil: "Profile",
    yeyilgan: "Eaten",
    qolgan: "Left",
    norma: "Goal",
    oshdi: "Over daily goal",
    kkal: "kcal",
    oqsil: "Protein",
    yog: "Fat",
    uglevod: "Carbs",
    gramm: "g",
    ovqatQoshish: "Add meal",
    rasmTanlash: "Choose photo",
    rasmOlish: "Take photo",
    tahlilQilish: "Analyze",
    tahlilJarayoni: "Analyzing meal...",
    qoldaKiritish: "Enter manually",
    saqlash: "Save",
    saqlanmoqda: "Saving...",
    ochirish: "Delete",
    orqaga: "Back",
    tahrirlash: "Edit",
    bugungiOvqatlar: "Today's meals",
    boshRoyxat: "No meals logged yet. Snap your first meal.",
    yuklanmoqda: "Loading...",
    taomNomi: "Meal name",
    tarkib: "Ingredients",
    porsiya: "Portion",
    vaqt: "Time",
    ism: "Name",
    boy: "Height (cm)",
    vazn: "Weight (kg)",
    yosh: "Age",
    jins: "Gender",
    ayol: "Female",
    erkak: "Male",
    faollik: "Activity level",
    faollikKam: "Sedentary",
    faollikYengil: "Light (1–3 days/wk)",
    faollikOrtacha: "Moderate (3–5 days/wk)",
    faollikFaol: "Active (6–7 days/wk)",
    faollikJuda: "Very active",
    maqsad: "Goal",
    maqsadOzish: "Lose weight",
    maqsadSaqlash: "Maintain weight",
    maqsadSemirish: "Gain weight",
    kunlikNorma: "Daily target",
    saqlashDavom: "Save & continue",
    taxminiyOgoh: "Estimates are approximate. Not medical advice.",
    rozilikMatn:
      "I agree to send food photos to Google Gemini AI for calorie estimation.",
    rozilikTalab: "Please accept the consent checkbox to continue.",
    yoshOgoh:
      "Weight-loss deficit is not applied under age 18 — maintenance target is shown.",
    pastkiChegaraOgoh:
      "For safety, daily calories are kept above the minimum threshold.",
    taomTopilmadi: "Could not recognize the dish. Please enter it manually.",
    aiXato:
      "AI is temporarily unavailable. Try again or enter the meal manually.",
    qaytaUrinish: "Try again",
    tilNomi: "Language",
    maslahatRasm: "Make sure the dish is well-lit and fully visible.",
    sanaTanlang: "Select date",
    aiHisoblash: "Calculate calories (AI)",
    hisoblanmoqda: "Calculating...",
    maxfiylikSiyosati: "Privacy Policy",
    maqsadVazn: "Target weight (kg)",
    taxminiyMuddat: "Estimated duration",
    hafta: "wks",
    maqsadVaznOgohOzish: "Target weight must be lower than current weight to lose weight.",
    maqsadVaznOgohSemirish: "Target weight must be higher than current weight to gain weight.",
  },
};
