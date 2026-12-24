import { matndanHisobla } from "@/lib/gemini";
import { serverSupabase } from "@/lib/supabase-server";
import type { Til } from "@/lib/til";

export async function POST(request: Request) {
  try {
    const supabase = await serverSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ xato: "Avval tizimga kiring." }, { status: 401 });
    }

    const b = await request.json();
    const nomi = String(b.nomi ?? "").trim();
    const gramm = Math.round(Number(b.gramm));
    const tilRaw = String(b.til || "uz");
    const til: Til = tilRaw === "ru" || tilRaw === "en" ? tilRaw : "uz";

    if (!nomi || !Number.isFinite(gramm) || gramm <= 0 || gramm > 10000) {
      return Response.json(
        { xato: "Taom nomi va grammini to'g'ri kiriting." },
        { status: 400 },
      );
    }

    const natija = await matndanHisobla(nomi, gramm, til);
    return Response.json(natija);
  } catch (e) {
    console.error("matn tahlil xatosi:", e);
    return Response.json(
      { xato: "AI bilan hisoblab bo'lmadi. Kaloriyani qo'lda kiriting." },
      { status: 502 },
    );
  }
}
