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
  maqsadVaznKg?: number | null;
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
  farqKg: number | null;
  taxminiyHafta: number | null;
  maqsadVaznXato: boolean;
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
 * - Maqsadli vazn berilganda 1 kg ≈ 7700 kkal asosida taxminiy hafta hisoblanadi.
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

  const oqsilUlush = amaldagiMaqsad === "ozish" ? 0.3 : 0.25;
  const yogUlush = 0.28;
  const uglevodUlush = 1 - oqsilUlush - yogUlush;

  const oqsil = Math.round((kaloriya * oqsilUlush) / 4);
  const yog = Math.round((kaloriya * yogUlush) / 9);
  const uglevod = Math.round((kaloriya * uglevodUlush) / 4);

  let farqKg: number | null = null;
  let taxminiyHafta: number | null = null;
  let maqsadVaznXato = false;

  if (
    k.maqsad !== "saqlash" &&
    typeof k.maqsadVaznKg === "number" &&
    Number.isFinite(k.maqsadVaznKg) &&
    k.maqsadVaznKg >= 20 &&
    k.maqsadVaznKg <= 300
  ) {
    farqKg = Math.round((k.maqsadVaznKg - k.vaznKg) * 10) / 10;
    if (k.maqsad === "ozish" && farqKg >= 0) maqsadVaznXato = true;
    if (k.maqsad === "semirish" && farqKg <= 0) maqsadVaznXato = true;

    const kunlikFarq = Math.abs(kaloriya - tdee);
    if (!maqsadVaznXato && !yoshOgohlantirish && kunlikFarq > 0) {
      const haftalikKg = (kunlikFarq * 7) / 7700;
      taxminiyHafta = Math.max(1, Math.ceil(Math.abs(farqKg) / haftalikKg));
    }
  }

  return {
    bmr,
    tdee,
    kaloriya,
    oqsil,
    yog,
    uglevod,
    yoshOgohlantirish,
    pastkiChegaraQollanildi,
    farqKg,
    taxminiyHafta,
    maqsadVaznXato,
  };
}
