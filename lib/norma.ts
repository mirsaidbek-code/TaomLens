export type Jins = "ayol" | "erkak";
export type Faollik = "kam" | "yengil" | "ortacha" | "faol" | "juda_faol";
export type Maqsad = "ozish" | "saqlash" | "semirish";

export type NormaKirish = {
  jins: Jins;
  yosh: number;
  boySm: number;
  vaznKg: number;
  faollik: Faollik;
  maqsad: Maqsad;
};

export type NormaNatija = {
  bmr: number;
  tdee: number;
  kaloriya: number;
  oqsil: number;
  yog: number;
  uglevod: number;
  yoshOgohlantirish: boolean;
  pastkiChegaraQollanildi: boolean;
};

const FAOLLIK_KOEFF: Record<Faollik, number> = {
  kam: 1.2,
  yengil: 1.375,
  ortacha: 1.55,
  faol: 1.725,
  juda_faol: 1.9,
};

/**
 * Mifflin-St Jeor formulasi + xavfsiz norma qoidalari (PRD):
 * - Ayollar uchun kamida 1200 kkal, erkaklar uchun kamida 1500 kkal.
 * - 18 yoshdan kichiklarga ozish defitsiti berilmaydi (saqlash normasi ishlatiladi).
 */
export function normaHisobla(k: NormaKirish): NormaNatija {
  const bazaviy =
    10 * k.vaznKg +
    6.25 * k.boySm -
    5 * k.yosh +
    (k.jins === "erkak" ? 5 : -161);

  const bmr = Math.round(Math.max(800, bazaviy));
  const tdee = Math.round(bmr * (FAOLLIK_KOEFF[k.faollik] ?? 1.55));

  const yoshOgohlantirish = k.yosh < 18 && k.maqsad === "ozish";
  const amaldagiMaqsad: Maqsad = yoshOgohlantirish ? "saqlash" : k.maqsad;

  let maqsadKaloriya = tdee;
  if (amaldagiMaqsad === "ozish") maqsadKaloriya = tdee - 450;
  if (amaldagiMaqsad === "semirish") maqsadKaloriya = tdee + 350;

  const minKaloriya = k.jins === "erkak" ? 1500 : 1200;
  const pastkiChegaraQollanildi = maqsadKaloriya < minKaloriya;
  const kaloriya = Math.round(Math.max(minKaloriya, maqsadKaloriya));

  // BJU taqsimoti: oqsil 25%, yog' 28%, uglevod 47% (ozishda oqsil 30%)
  const oqsilUlush = amaldagiMaqsad === "ozish" ? 0.3 : 0.25;
  const yogUlush = 0.28;
  const uglevodUlush = 1 - oqsilUlush - yogUlush;

  const oqsil = Math.round((kaloriya * oqsilUlush) / 4);
  const yog = Math.round((kaloriya * yogUlush) / 9);
  const uglevod = Math.round((kaloriya * uglevodUlush) / 4);

  return {
    bmr,
    tdee,
    kaloriya,
    oqsil,
    yog,
    uglevod,
    yoshOgohlantirish,
    pastkiChegaraQollanildi,
  };
}
