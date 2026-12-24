import { rasmniTahlilQil } from "@/lib/gemini";
import { serverSupabase } from "@/lib/supabase-server";
import type { Til } from "@/lib/til";

const MAKS_HAJM = 5 * 1024 * 1024;
const RUXSAT = ["image/jpeg", "image/png", "image/webp"];

export async function POST(request: Request) {
  try {
    const supabase = await serverSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ xato: "Avval tizimga kiring." }, { status: 401 });
    }

    const forma = await request.formData();
    const fayl = forma.get("rasm");
    const tilRaw = String(forma.get("til") || "uz");
    const til: Til = tilRaw === "ru" || tilRaw === "en" ? tilRaw : "uz";

    if (!(fayl instanceof File)) {
      return Response.json({ xato: "Rasm yuborilmadi." }, { status: 400 });
    }
    if (!RUXSAT.includes(fayl.type)) {
      return Response.json(
        { xato: "Faqat JPG, PNG yoki WebP rasm yuklang." },
        { status: 400 },
      );
    }
    if (fayl.size > MAKS_HAJM) {
      return Response.json(
        { xato: "Rasm juda katta (5 MB dan oshmasin)." },
        { status: 400 },
      );
    }

    const base64 = Buffer.from(await fayl.arrayBuffer()).toString("base64");
    const natija = await rasmniTahlilQil(base64, fayl.type, til);

    await supabase.from("analitika_hodisalar").insert({
      user_id: user.id,
      hodisa: "rasm_tahlil",
      tafsilot: { topildi: natija.topildi, til },
    });

    return Response.json(natija);
  } catch (e) {
    console.error("tahlil xatosi:", e);
    return Response.json(
      { xato: "AI hozir ishlamayapti. Keyinroq urinib ko'ring." },
      { status: 502 },
    );
  }
}
