import { serverSupabase } from "@/lib/supabase-server";

const BUCKET = "ovqat-rasmlari";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = await serverSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ xato: "Avval tizimga kiring." }, { status: 401 });
    }

    const { id } = await params;
    const b = await request.json();
    const nomi = String(b.nomi ?? "").trim();
    const kaloriya = Math.round(Number(b.kaloriya));
    if (!nomi || !Number.isFinite(kaloriya) || kaloriya < 0) {
      return Response.json(
        { xato: "Nom va kaloriya to'g'ri bo'lsin." },
        { status: 400 },
      );
    }

    const son = (v: unknown) => Math.max(0, Number(v) || 0);
    const { data, error } = await supabase
      .from("ovqat_yozuvlari")
      .update({
        nomi,
        gramm: Math.round(son(b.gramm)),
        kaloriya,
        oqsil: son(b.oqsil),
        yog: son(b.yog),
        uglevod: son(b.uglevod),
      })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) throw error;
    return Response.json(data);
  } catch (e) {
    console.error("ovqat PATCH xatosi:", e);
    return Response.json({ xato: "Yangilab bo'lmadi." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = await serverSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ xato: "Avval tizimga kiring." }, { status: 401 });
    }

    const { id } = await params;
    const { data: eski } = await supabase
      .from("ovqat_yozuvlari")
      .select("rasm_url")
      .eq("id", id)
      .eq("user_id", user.id)
      .maybeSingle();

    const { error } = await supabase
      .from("ovqat_yozuvlari")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) throw error;

    if (eski?.rasm_url) {
      await supabase.storage.from(BUCKET).remove([eski.rasm_url]);
    }

    return Response.json({ ok: true });
  } catch (e) {
    console.error("ovqat DELETE xatosi:", e);
    return Response.json({ xato: "O'chirib bo'lmadi." }, { status: 500 });
  }
}
