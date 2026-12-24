"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  OvqatTahrirModal,
  type OvqatYozuv,
} from "@/components/OvqatTahrirModal";
import { PastkiNav } from "@/components/PastkiNav";
import { TilAlmashtirgich, useTil } from "@/components/TilProvider";

type Profil = {
  ism: string;
  til: "uz" | "ru" | "en";
  vazn_kg?: number;
  maqsad_vazn_kg?: number | null;
  kunlik_kaloriya: number;
  kunlik_oqsil: number;
  kunlik_yog: number;
  kunlik_uglevod: number;
  rozilik_berilgan: boolean;
};

function bugunOraligi() {
  const b = new Date();
  b.setHours(0, 0, 0, 0);
  const t = new Date(b);
  t.setDate(t.getDate() + 1);
  return { from: b.toISOString(), to: t.toISOString() };
}

const soat = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function BoshSahifa() {
  const { setTil, t } = useTil();
  const router = useRouter();
  const [profil, setProfil] = useState<Profil | null>(null);
  const [yozuvlar, setYozuvlar] = useState<OvqatYozuv[] | null>(null);
  const [tanlangan, setTanlangan] = useState<OvqatYozuv | null>(null);
  const [versiya, setVersiya] = useState(0);
  const [xato, setXato] = useState("");
  const [bugunMatn, setBugunMatn] = useState("");

  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setBugunMatn(new Date().toLocaleDateString()),
    );
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    let bekor = false;
    (async () => {
      try {
        const { from, to } = bugunOraligi();
        const [pr, r] = await Promise.all([
          fetch("/api/profil"),
          fetch(`/api/ovqat?from=${from}&to=${to}`),
        ]);
        if (pr.status === 401) {
          router.push("/kirish");
          return;
        }
        const [pd, d] = await Promise.all([pr.json(), r.json()]);
        if (bekor) return;
        if (!pd.profil || !pd.profil.rozilik_berilgan) {
          router.push("/profil");
          return;
        }
        setProfil(pd.profil);
        if (pd.profil.til) setTil(pd.profil.til);
        if (!r.ok) throw new Error(d.xato);
        setYozuvlar(d.yozuvlar);
        setXato("");
      } catch {
        if (!bekor) {
          setXato("Ma'lumotni yuklab bo'lmadi.");
          setYozuvlar([]);
        }
      }
    })();
    return () => {
      bekor = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [versiya, router]);

  const norma = profil?.kunlik_kaloriya ?? 2000;
  const oqsilNorma = profil?.kunlik_oqsil ?? 120;
  const yogNorma = profil?.kunlik_yog ?? 65;
  const uglevodNorma = profil?.kunlik_uglevod ?? 230;

  const list = yozuvlar ?? [];
  const jamiKal = list.reduce((s, y) => s + y.kaloriya, 0);
  const jamiOqsil = Math.round(list.reduce((s, y) => s + Number(y.oqsil), 0));
  const jamiYog = Math.round(list.reduce((s, y) => s + Number(y.yog), 0));
  const jamiUgl = Math.round(list.reduce((s, y) => s + Number(y.uglevod), 0));

  const qolgan = norma - jamiKal;
  const oshdi = qolgan < 0;
  const foiz = Math.min(100, Math.round((jamiKal / norma) * 100));

  return (
    <div className="min-h-full flex flex-col flex-1">
      <main className="mx-auto w-full max-w-[480px] flex-1 px-4 py-6 flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="font-sarlavha text-2xl font-bold">{t.bugun}</h1>
            <p className="text-sm text-matn-ikkinchi">
              {bugunMatn}
              {profil?.vazn_kg && profil?.maqsad_vazn_kg
                ? ` · ${profil.vazn_kg} → ${profil.maqsad_vazn_kg} kg`
                : ""}
            </p>
          </div>
          <TilAlmashtirgich />
        </header>

        <section className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-3">
          <div className="grid grid-cols-3 text-center items-end">
            <div>
              <div className="text-xs text-matn-ikkinchi">{t.yeyilgan}</div>
              <div className="font-sarlavha text-lg font-bold">{jamiKal}</div>
            </div>
            <div>
              <div className="text-xs text-matn-ikkinchi">
                {oshdi ? t.oshdi : t.qolgan}
              </div>
              <div
                className={`font-sarlavha text-3xl font-extrabold ${
                  oshdi ? "text-xato" : "text-matn"
                }`}
              >
                {Math.abs(qolgan)}
              </div>
            </div>
            <div>
              <div className="text-xs text-matn-ikkinchi">{t.norma}</div>
              <div className="font-sarlavha text-lg font-bold">{norma}</div>
            </div>
          </div>

          <div className="h-2.5 rounded-full bg-chegara overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                oshdi ? "bg-xato" : "bg-asosiy"
              }`}
              style={{ width: `${foiz}%` }}
            />
          </div>

          {oshdi && (
            <div className="bg-xato-fon text-xato text-sm font-semibold rounded-kichik px-3 py-2">
              {t.oshdi}: +{Math.abs(qolgan)} {t.kkal}
            </div>
          )}
        </section>

        <section className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-2.5">
          {[
            { nom: t.oqsil, v: jamiOqsil, m: oqsilNorma, rang: "bg-asosiy" },
            { nom: t.yog, v: jamiYog, m: yogNorma, rang: "bg-urgu" },
            { nom: t.uglevod, v: jamiUgl, m: uglevodNorma, rang: "bg-asosiy" },
          ].map((b) => (
            <div
              key={b.nom}
              className="grid grid-cols-[76px_1fr_72px] items-center gap-2 text-sm"
            >
              <span className="text-matn-ikkinchi">{b.nom}</span>
              <div className="h-2 rounded-full bg-chegara overflow-hidden">
                <div
                  className={`h-full rounded-full ${b.rang}`}
                  style={{ width: `${Math.min(100, (b.v / b.m) * 100)}%` }}
                />
              </div>
              <span className="text-right text-xs text-matn-ikkinchi">
                {b.v}/{b.m} {t.gramm}
              </span>
            </div>
          ))}
        </section>

        <Link
          href="/qoshish"
          className="h-12 rounded-kichik bg-asosiy text-white font-semibold flex items-center justify-center active:bg-asosiy-to"
        >
          {t.ovqatQoshish}
        </Link>

        <section className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)]">
          <h2 className="font-sarlavha text-lg font-semibold">
            {t.bugungiOvqatlar}
          </h2>
          {xato && <p className="mt-2 text-sm text-xato">{xato}</p>}
          {yozuvlar === null ? (
            <p className="py-6 text-center text-sm text-matn-ikkinchi">
              {t.yuklanmoqda}
            </p>
          ) : yozuvlar.length === 0 ? (
            <p className="py-6 text-center text-sm text-matn-ikkinchi">
              {t.boshRoyxat}
            </p>
          ) : (
            <ul className="mt-2">
              {yozuvlar.map((y) => (
                <li
                  key={y.id}
                  onClick={() => setTanlangan(y)}
                  className="flex items-center gap-3 py-3 border-t border-chegara first:border-t-0 cursor-pointer"
                >
                  {y.rasm_korinish ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={y.rasm_korinish}
                      alt={y.nomi}
                      className="h-12 w-12 rounded-full object-cover flex-none"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-rasm-fon flex items-center justify-center text-xl flex-none">
                      🍽️
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <b className="block font-semibold truncate">{y.nomi}</b>
                    <span className="text-xs text-matn-ikkinchi">
                      {soat(y.vaqt)} · O{Math.round(Number(y.oqsil))} Y
                      {Math.round(Number(y.yog))} U
                      {Math.round(Number(y.uglevod))}
                    </span>
                  </div>
                  <b className="text-sm whitespace-nowrap">
                    {y.kaloriya} {t.kkal}
                  </b>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <PastkiNav />

      {tanlangan && (
        <OvqatTahrirModal
          yozuv={tanlangan}
          onYopish={() => setTanlangan(null)}
          onYangilandi={() => setVersiya((v) => v + 1)}
        />
      )}
    </div>
  );
}
