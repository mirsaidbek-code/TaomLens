import {
  normaHisobla,
  type Faollik,
  type Jins,
  type Maqsad,
} from "@/lib/norma";
import { serverSupabase } from "@/lib/supabase-server";
import type { Til } from "@/lib/til";

export async function GET() {
  try {
    const supabase = await serverSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ xato: "Avval tizimga kiring." }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("profillar")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (error) throw error;
    return Response.json({
      profil: data,
      foydalanuvchi: {
        id: user.id,
        email: user.email,
        ism: user.user_metadata?.full_name || "",
        avatar_url: user.user_metadata?.avatar_url || null,
      },
    });
  } catch (e) {
    console.error("profil GET xatosi:", e);
    return Response.json({ xato: "Profilni yuklab bo'lmadi." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const supabase = await serverSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ xato: "Avval tizimga kiring." }, { status: 401 });
    }

    const b = await request.json();
    const jins: Jins = b.jins === "erkak" ? "erkak" : "ayol";
    const yosh = Math.min(120, Math.max(10, Math.round(Number(b.yosh) || 25)));
    const boySm = Math.min(250, Math.max(80, Number(b.boy_sm) || 170));
    const vaznKg = Math.min(300, Math.max(20, Number(b.vazn_kg) || 70));
    const faollik: Faollik = (
      ["kam", "yengil", "ortacha", "faol", "juda_faol"] as const
    ).includes(b.faollik)
      ? b.faollik
      : "ortacha";
    const maqsad: Maqsad = (["ozish", "saqlash", "semirish"] as const).includes(
      b.maqsad,
    )
      ? b.maqsad
      : "saqlash";
    const rawMaqsadVazn =
      maqsad === "saqlash" || b.maqsad_vazn_kg === "" || b.maqsad_vazn_kg == null
        ? null
        : Math.min(300, Math.max(20, Number(b.maqsad_vazn_kg)));
    const maqsadVaznKg =
      rawMaqsadVazn !== null && Number.isFinite(rawMaqsadVazn)
        ? rawMaqsadVazn
        : null;
    const til: Til = b.til === "ru" || b.til === "en" ? b.til : "uz";
    const rozilik = Boolean(b.rozilik_berilgan);

    if (!rozilik) {
      return Response.json(
        { xato: "Davom etish uchun rozilik belgisini qo'ying." },
        { status: 400 },
      );
    }

    const norma = normaHisobla({
      jins,
      yosh,
      boySm,
      vaznKg,
      faollik,
      maqsad,
      maqsadVaznKg,
    });

    const { data, error } = await supabase
      .from("profillar")
      .upsert({
        id: user.id,
        ism: String(b.ism || "").trim(),
        avatar_url: b.avatar_url ? String(b.avatar_url) : null,
        til,
        jins,
        yosh,
        boy_sm: boySm,
        vazn_kg: vaznKg,
        maqsad_vazn_kg: maqsadVaznKg,
        faollik,
        maqsad,
        kunlik_kaloriya: norma.kaloriya,
        kunlik_oqsil: norma.oqsil,
        kunlik_yog: norma.yog,
        kunlik_uglevod: norma.uglevod,
        rozilik_berilgan: true,
        rozilik_vaqti: new Date().toISOString(),
        yangilangan_vaqt: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return Response.json({ profil: data, norma });
  } catch (e) {
    console.error("profil PUT xatosi:", e);
    return Response.json({ xato: "Profilni saqlab bo'lmadi." }, { status: 500 });
  }
}
