import { serverSupabase } from "@/lib/supabase-server";

const BUCKET = "ovqat-rasmlari";

export async function GET(request: Request) {
  try {
    const supabase = await serverSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ xato: "Avval tizimga kiring." }, { status: 401 });
    }

    const url = new URL(request.url);
    const boshlanish = url.searchParams.get("from");
    const tugash = url.searchParams.get("to");
    if (!boshlanish || !tugash) {
      return Response.json({ xato: "Sana oralig'i kerak." }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("ovqat_yozuvlari")
      .select(
        "id, nomi, gramm, kaloriya, oqsil, yog, uglevod, vaqt, rasm_url, ovqat_tarkibi(id, nomi, gramm, kaloriya, oqsil, yog, uglevod)",
      )
      .eq("user_id", user.id)
      .gte("vaqt", boshlanish)
      .lt("vaqt", tugash)
      .order("vaqt", { ascending: true });

    if (error) throw error;

    const rasmYollari = (data ?? [])
      .map((y) => y.rasm_url)
      .filter((p): p is string => Boolean(p));

    const imzoXarita = new Map<string, string>();
    if (rasmYollari.length > 0) {
      const { data: signedList } = await supabase.storage
        .from(BUCKET)
        .createSignedUrls(rasmYollari, 3600);
      for (const item of signedList ?? []) {
        if (item.path && item.signedUrl) {
          imzoXarita.set(item.path, item.signedUrl);
        }
      }
    }

    const yozuvlar = (data ?? []).map((y) => ({
      ...y,
      rasm_korinish: y.rasm_url ? (imzoXarita.get(y.rasm_url) ?? null) : null,
      tarkib: y.ovqat_tarkibi ?? [],
    }));

    return Response.json({ yozuvlar });
  } catch (e) {
    console.error("ovqat GET xatosi:", e);
    return Response.json(
      { xato: "Ma'lumotni yuklab bo'lmadi." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await serverSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ xato: "Avval tizimga kiring." }, { status: 401 });
    }

    const contentType = request.headers.get("content-type") || "";
    let payload: Record<string, unknown> = {};
    let rasmFayl: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const forma = await request.formData();
      const rawJson = String(forma.get("malumot") || "{}");
      payload = JSON.parse(rawJson);
      const f = forma.get("rasm");
      if (f instanceof File && f.size > 0 && f.size <= 5 * 1024 * 1024) {
        rasmFayl = f;
      }
    } else {
      payload = await request.json();
    }

    const nomi = String(payload.nomi ?? "").trim();
    const kaloriya = Math.round(Number(payload.kaloriya));
    if (!nomi || !Number.isFinite(kaloriya) || kaloriya < 0) {
      return Response.json(
        { xato: "Nom va kaloriya to'g'ri bo'lsin." },
        { status: 400 },
      );
    }

    let rasmYoli: string | null = null;
    if (rasmFayl) {
      const ext = rasmFayl.type === "image/png" ? "png" : "jpg";
      const yol = `${user.id}/${crypto.randomUUID()}.${ext}`;
      const buf = Buffer.from(await rasmFayl.arrayBuffer());
      const { error: yukError } = await supabase.storage
        .from(BUCKET)
        .upload(yol, buf, { contentType: rasmFayl.type, upsert: false });
      if (!yukError) {
        rasmYoli = yol;
      } else {
        console.error("storage yuklash xatosi:", yukError);
      }
    }

    const son = (v: unknown) => Math.max(0, Number(v) || 0);
    const vaqt =
      typeof payload.vaqt === "string" && !Number.isNaN(Date.parse(payload.vaqt))
        ? payload.vaqt
        : new Date().toISOString();

    const { data, error } = await supabase
      .from("ovqat_yozuvlari")
      .insert({
        user_id: user.id,
        nomi,
        gramm: Math.round(son(payload.gramm)),
        kaloriya,
        oqsil: son(payload.oqsil),
        yog: son(payload.yog),
        uglevod: son(payload.uglevod),
        vaqt,
        rasm_url: rasmYoli,
      })
      .select()
      .single();

    if (error) throw error;

    const tarkib = Array.isArray(payload.tarkib) ? payload.tarkib : [];
    if (tarkib.length > 0) {
      const qatorlar = tarkib
        .filter((q) => q && typeof q.nomi === "string" && q.nomi.trim())
        .map((q) => ({
          ovqat_id: data.id,
          nomi: String(q.nomi).trim(),
          gramm: Math.round(son(q.gramm)),
          kaloriya: Math.round(son(q.kaloriya)),
          oqsil: son(q.oqsil),
          yog: son(q.yog),
          uglevod: son(q.uglevod),
        }));
      if (qatorlar.length > 0) {
        await supabase.from("ovqat_tarkibi").insert(qatorlar);
      }
    }

    await supabase.from("analitika_hodisalar").insert({
      user_id: user.id,
      hodisa: rasmYoli ? "ovqat_saqlandi" : "qolda_saqlandi",
      tafsilot: { kaloriya },
    });

    return Response.json(data, { status: 201 });
  } catch (e) {
    console.error("ovqat POST xatosi:", e);
    return Response.json({ xato: "Saqlab bo'lmadi." }, { status: 500 });
  }
}
