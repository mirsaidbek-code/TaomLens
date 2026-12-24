import { serverSupabase } from "@/lib/supabase-server";

export async function POST(request: Request) {
  try {
    const b = await request.json();
    const xabar = String(b.xabar || "").slice(0, 500);
    const manzil = String(b.manzil || "").slice(0, 200);

    console.error("[TaomLens client error]", { xabar, manzil });

    const supabase = await serverSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    await supabase.from("analitika_hodisalar").insert({
      user_id: user?.id ?? null,
      hodisa: "xato",
      tafsilot: { xabar, manzil },
    });

    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 200 });
  }
}
