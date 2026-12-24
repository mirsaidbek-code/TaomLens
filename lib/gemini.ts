import { GoogleGenAI, Type } from "@google/genai";
import type { Til } from "./til";

export type TarkibQism = {
  nomi: string;
  gramm: number;
  kaloriya: number;
  oqsil: number;
  yog: number;
  uglevod: number;
};

export type TahlilNatija = {
  topildi: boolean;
  nomi: string;
  gramm: number;
  kaloriya: number;
  oqsil: number;
  yog: number;
  uglevod: number;
  tarkib: TarkibQism[];
};

const TIL_YOZUVI: Record<Til, string> = {
  uz: "o'zbek tilida (faqat lotin alifbosida)",
  ru: "на русском языке",
  en: "in English",
};

function promptYasa(til: Til) {
  return `Sen ovqat rasmlarini tahlil qiladigan aniq ovqatlanish yordamchisisan.
Rasmdagi taomni va uning tarkibiy qismlarini aniqla.
O'zbek va Markaziy Osiyo milliy taomlarini yaxshi taniysan: to'y oshi / palov, somsa (tandir/qatlama), manti, lag'mon (qovurma/suyuq), shashlik, sho'rva, mastava, chuchvara, norin, dimlama, qozonkabob, non (obi non / patir), achchiq-chuchuk, qatiq, choy va boshqalar.
Har bir tarkibiy qism va umumiy porsiyaning taxminiy og'irligini grammda baho ber.
Shu porsiya uchun jami kaloriya (kkal), oqsil (g), yog' (g) va uglevod (g) ni hisobla.
Barcha taom va tarkib nomlarini ${TIL_YOZUVI[til]} yoz.
Agar rasmda ovqat bo'lmasa yoki rasm juda xira bo'lib taomni aniqlab bo'lmasa: topildi=false, nomi="", barcha sonlar 0, tarkib=[] qaytar.
Faqat JSON qaytar.`;
}

function kutish(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function rasmniTahlilQil(
  base64: string,
  mimeType: string,
  til: Til = "uz",
): Promise<TahlilNatija> {
  const kalit = process.env.GEMINI_API_KEY;
  if (!kalit) throw new Error("GEMINI_API_KEY sozlanmagan");

  const ai = new GoogleGenAI({ apiKey: kalit });
  let oxirgiXato: unknown;

  for (let urinish = 0; urinish < 2; urinish++) {
    try {
      const javob = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: [
          { inlineData: { data: base64, mimeType } },
          { text: promptYasa(til) },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              topildi: { type: Type.BOOLEAN },
              nomi: { type: Type.STRING },
              gramm: { type: Type.NUMBER },
              kaloriya: { type: Type.NUMBER },
              oqsil: { type: Type.NUMBER },
              yog: { type: Type.NUMBER },
              uglevod: { type: Type.NUMBER },
              tarkib: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    nomi: { type: Type.STRING },
                    gramm: { type: Type.NUMBER },
                    kaloriya: { type: Type.NUMBER },
                    oqsil: { type: Type.NUMBER },
                    yog: { type: Type.NUMBER },
                    uglevod: { type: Type.NUMBER },
                  },
                  required: ["nomi", "gramm", "kaloriya", "oqsil", "yog", "uglevod"],
                },
              },
            },
            required: [
              "topildi",
              "nomi",
              "gramm",
              "kaloriya",
              "oqsil",
              "yog",
              "uglevod",
              "tarkib",
            ],
          },
        },
      });

      const matn = javob.text;
      if (!matn) throw new Error("AI bo'sh javob qaytardi");
      const n = JSON.parse(matn) as Partial<TahlilNatija>;
      const son = (v: unknown) => Math.max(0, Math.round(Number(v) || 0));

      return {
        topildi: Boolean(n.topildi),
        nomi: String(n.nomi || "").trim(),
        gramm: son(n.gramm),
        kaloriya: son(n.kaloriya),
        oqsil: son(n.oqsil),
        yog: son(n.yog),
        uglevod: son(n.uglevod),
        tarkib: Array.isArray(n.tarkib)
          ? n.tarkib.slice(0, 12).map((q) => ({
              nomi: String(q.nomi || "").trim(),
              gramm: son(q.gramm),
              kaloriya: son(q.kaloriya),
              oqsil: son(q.oqsil),
              yog: son(q.yog),
              uglevod: son(q.uglevod),
            }))
          : [],
      };
    } catch (e) {
      oxirgiXato = e;
      if (urinish === 0) await kutish(1200);
    }
  }

  throw oxirgiXato;
}

export type MatnHisobNatija = {
  kaloriya: number;
  oqsil: number;
  yog: number;
  uglevod: number;
};

export async function matndanHisobla(
  nomi: string,
  gramm: number,
  til: Til = "uz",
): Promise<MatnHisobNatija> {
  const kalit = process.env.GEMINI_API_KEY;
  if (!kalit) throw new Error("GEMINI_API_KEY sozlanmagan");

  const ai = new GoogleGenAI({ apiKey: kalit });
  const prompt = `Sen aniq ovqatlanish yordamchisisan (o'zbek va jahon taomlarini yaxshi bilasan).
Taom: "${nomi}"
Og'irligi: ${gramm} gramm.
Shu ${gramm} gramm porsiya uchun jami kaloriya (kkal), oqsil (g), yog' (g) va uglevod (g) ni hisobla.
Javob tili konteksti: ${TIL_YOZUVI[til]}. Faqat JSON qaytar.`;

  const javob = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: [{ text: prompt }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          kaloriya: { type: Type.NUMBER },
          oqsil: { type: Type.NUMBER },
          yog: { type: Type.NUMBER },
          uglevod: { type: Type.NUMBER },
        },
        required: ["kaloriya", "oqsil", "yog", "uglevod"],
      },
    },
  });

  const matn = javob.text;
  if (!matn) throw new Error("AI bo'sh javob qaytardi");
  const n = JSON.parse(matn) as Partial<MatnHisobNatija>;
  const son = (v: unknown) => Math.max(0, Math.round(Number(v) || 0));

  return {
    kaloriya: son(n.kaloriya),
    oqsil: son(n.oqsil),
    yog: son(n.yog),
    uglevod: son(n.uglevod),
  };
}
