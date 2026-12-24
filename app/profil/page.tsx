"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  normaHisobla,
  type Faollik,
  type Jins,
  type Maqsad,
} from "@/lib/norma";
import { brauzerSupabase } from "@/lib/supabase-client";
import { PastkiNav } from "@/components/PastkiNav";
import { TilAlmashtirgich, useTil } from "@/components/TilProvider";
import type { Til } from "@/lib/til";

export default function ProfilSahifa() {
  const { til, setTil, t } = useTil();
  const router = useRouter();

  const [yuklanmoqda, setYuklanmoqda] = useState(true);
  const [mavjudProfil, setMavjudProfil] = useState(false);
  const [ism, setIsm] = useState("");
  const [jins, setJins] = useState<Jins>("ayol");
  const [yosh, setYosh] = useState("25");
  const [boySm, setBoySm] = useState("168");
  const [vaznKg, setVaznKg] = useState("68");
  const [maqsadVaznKg, setMaqsadVaznKg] = useState("62");
  const [faollik, setFaollik] = useState<Faollik>("ortacha");
  const [maqsad, setMaqsad] = useState<Maqsad>("ozish");
  const [rozilik, setRozilik] = useState(false);
  const [saqlanmoqda, setSaqlanmoqda] = useState(false);
  const [xato, setXato] = useState("");

  useEffect(() => {
    let bekor = false;
    (async () => {
      try {
        const r = await fetch("/api/profil");
        if (r.status === 401) {
          router.push("/kirish");
          return;
        }
        const d = await r.json();
        if (bekor) return;
        if (d.profil) {
          setMavjudProfil(true);
          setIsm(d.profil.ism || "");
          setJins(d.profil.jins || "ayol");
          setYosh(String(d.profil.yosh || 25));
          setBoySm(String(d.profil.boy_sm || 168));
          setVaznKg(String(d.profil.vazn_kg || 68));
          setMaqsadVaznKg(
            d.profil.maqsad_vazn_kg != null ? String(d.profil.maqsad_vazn_kg) : "",
          );
          setFaollik(d.profil.faollik || "ortacha");
          setMaqsad(d.profil.maqsad || "ozish");
          setRozilik(Boolean(d.profil.rozilik_berilgan));
          if (d.profil.til === "uz" || d.profil.til === "ru" || d.profil.til === "en") {
            setTil(d.profil.til);
          }
        } else if (d.foydalanuvchi?.ism) {
          setIsm(d.foydalanuvchi.ism);
        }
      } catch {
        if (!bekor) setXato("Profilni yuklab bo'lmadi.");
      } finally {
        if (!bekor) setYuklanmoqda(false);
      }
    })();
    return () => {
      bekor = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const hisob = normaHisobla({
    jins,
    yosh: Number(yosh) || 25,
    boySm: Number(boySm) || 168,
    vaznKg: Number(vaznKg) || 68,
    faollik,
    maqsad,
    maqsadVaznKg:
      maqsad !== "saqlash" && maqsadVaznKg ? Number(maqsadVaznKg) : null,
  });

  async function saqla(e: FormEvent) {
    e.preventDefault();
    if (!rozilik) {
      setXato(t.rozilikTalab);
      return;
    }
    setSaqlanmoqda(true);
    setXato("");
    try {
      const r = await fetch("/api/profil", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ism,
          jins,
          yosh: Number(yosh),
          boy_sm: Number(boySm),
          vazn_kg: Number(vaznKg),
          maqsad_vazn_kg:
            maqsad !== "saqlash" && maqsadVaznKg ? Number(maqsadVaznKg) : null,
          faollik,
          maqsad,
          til,
          rozilik_berilgan: rozilik,
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.xato || "Xatolik");
      router.push("/");
      router.refresh();
    } catch (err) {
      setXato(err instanceof Error ? err.message : "Xatolik");
    } finally {
      setSaqlanmoqda(false);
    }
  }

  async function chiqish() {
    const supabase = brauzerSupabase();
    await supabase.auth.signOut();
    router.push("/kirish");
    router.refresh();
  }

  if (yuklanmoqda) {
    return (
      <main className="mx-auto w-full max-w-[480px] flex-1 px-4 py-10 text-center text-sm text-matn-ikkinchi">
        {t.yuklanmoqda}
      </main>
    );
  }

  return (
    <div className="min-h-full flex flex-col flex-1">
      <main className="mx-auto w-full max-w-[480px] flex-1 px-4 py-6 flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <h1 className="font-sarlavha text-2xl font-bold">{t.profil}</h1>
          <TilAlmashtirgich />
        </header>

        <form onSubmit={saqla} className="flex flex-col gap-4">
          <section className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-3">
            <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
              {t.ism}
              <input
                value={ism}
                onChange={(e) => setIsm(e.target.value)}
                className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
                {t.boy}
                <input
                  type="number"
                  min={80}
                  max={250}
                  required
                  value={boySm}
                  onChange={(e) => setBoySm(e.target.value)}
                  className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
                {t.vazn}
                <input
                  type="number"
                  min={20}
                  max={300}
                  step="0.1"
                  required
                  value={vaznKg}
                  onChange={(e) => setVaznKg(e.target.value)}
                  className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
                {t.yosh}
                <input
                  type="number"
                  min={10}
                  max={120}
                  required
                  value={yosh}
                  onChange={(e) => setYosh(e.target.value)}
                  className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
                {t.jins}
                <select
                  value={jins}
                  onChange={(e) => setJins(e.target.value as Jins)}
                  className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
                >
                  <option value="ayol">{t.ayol}</option>
                  <option value="erkak">{t.erkak}</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
              {t.faollik}
              <select
                value={faollik}
                onChange={(e) => setFaollik(e.target.value as Faollik)}
                className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
              >
                <option value="kam">{t.faollikKam}</option>
                <option value="yengil">{t.faollikYengil}</option>
                <option value="ortacha">{t.faollikOrtacha}</option>
                <option value="faol">{t.faollikFaol}</option>
                <option value="juda_faol">{t.faollikJuda}</option>
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
              {t.maqsad}
              <select
                value={maqsad}
                onChange={(e) => setMaqsad(e.target.value as Maqsad)}
                className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
              >
                <option value="ozish">{t.maqsadOzish}</option>
                <option value="saqlash">{t.maqsadSaqlash}</option>
                <option value="semirish">{t.maqsadSemirish}</option>
              </select>
            </label>

            {maqsad !== "saqlash" && (
              <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
                {t.maqsadVazn}
                <input
                  type="number"
                  min={20}
                  max={300}
                  step="0.1"
                  value={maqsadVaznKg}
                  onChange={(e) => setMaqsadVaznKg(e.target.value)}
                  placeholder={maqsad === "ozish" ? "62" : "78"}
                  className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
                />
              </label>
            )}

            <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
              {t.tilNomi}
              <select
                value={til}
                onChange={(e) => setTil(e.target.value as Til)}
                className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
              >
                <option value="uz">O&apos;zbek (lotin)</option>
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
            </label>
          </section>

          <section className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-2">
            <h2 className="font-sarlavha text-lg font-semibold">
              {t.kunlikNorma}
            </h2>
            <div className="font-sarlavha text-3xl font-extrabold text-asosiy">
              {hisob.kaloriya.toLocaleString("ru-RU")} {t.kkal}
            </div>
            <p className="text-sm text-matn-ikkinchi">
              {t.oqsil} {hisob.oqsil} {t.gramm} · {t.yog} {hisob.yog} {t.gramm} ·{" "}
              {t.uglevod} {hisob.uglevod} {t.gramm}
            </p>
            {hisob.farqKg !== null && !hisob.maqsadVaznXato && (
              <p className="text-sm font-semibold text-matn">
                {vaznKg} kg → {maqsadVaznKg} kg (
                {hisob.farqKg > 0 ? `+${hisob.farqKg}` : hisob.farqKg} kg)
                {hisob.taxminiyHafta
                  ? ` · ${t.taxminiyMuddat}: ~${hisob.taxminiyHafta} ${t.hafta}`
                  : ""}
              </p>
            )}
            {hisob.maqsadVaznXato && (
              <p className="text-xs text-xato bg-xato-fon rounded-kichik p-2.5">
                {maqsad === "ozish"
                  ? t.maqsadVaznOgohOzish
                  : t.maqsadVaznOgohSemirish}
              </p>
            )}
            {hisob.yoshOgohlantirish && (
              <p className="text-xs text-xato bg-xato-fon rounded-kichik p-2.5">
                {t.yoshOgoh}
              </p>
            )}
            {hisob.pastkiChegaraQollanildi && (
              <p className="text-xs text-matn-ikkinchi bg-fon rounded-kichik p-2.5">
                {t.pastkiChegaraOgoh}
              </p>
            )}
            <p className="text-xs text-matn-ikkinchi">{t.taxminiyOgoh}</p>
          </section>

          <label className="flex items-start gap-2.5 text-xs text-matn-ikkinchi bg-sirt rounded-orta p-3 shadow-[0_1px_3px_rgba(27,42,34,.08)]">
            <input
              type="checkbox"
              checked={rozilik}
              onChange={(e) => setRozilik(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-asosiy"
            />
            <span>{t.rozilikMatn}</span>
          </label>

          {xato && <p className="text-sm text-xato">{xato}</p>}

          <button
            type="submit"
            disabled={saqlanmoqda}
            className="h-12 rounded-kichik bg-asosiy text-white font-semibold disabled:opacity-50 active:bg-asosiy-to"
          >
            {saqlanmoqda
              ? t.saqlanmoqda
              : mavjudProfil
                ? t.saqlash
                : t.saqlashDavom}
          </button>

          <button
            type="button"
            onClick={chiqish}
            className="h-12 rounded-kichik border-[1.5px] border-chegara text-matn-ikkinchi font-semibold bg-sirt"
          >
            {t.chiqish}
          </button>
        </form>
      </main>

      {mavjudProfil && <PastkiNav />}
    </div>
  );
}
