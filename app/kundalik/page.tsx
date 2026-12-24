"use client";

import { useEffect, useState } from "react";
import {
  OvqatTahrirModal,
  type OvqatYozuv,
} from "@/components/OvqatTahrirModal";
import { PastkiNav } from "@/components/PastkiNav";
import { TilAlmashtirgich, useTil } from "@/components/TilProvider";

function sanaFormat(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const k = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${k}`;
}

function kunOraligi(sanaStr: string) {
  const [y, m, k] = sanaStr.split("-").map(Number);
  const b = new Date(y, m - 1, k, 0, 0, 0, 0);
  const t = new Date(y, m - 1, k + 1, 0, 0, 0, 0);
  return { from: b.toISOString(), to: t.toISOString() };
}

const soat = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function KundalikSahifa() {
  const { t } = useTil();
  const [sana, setSana] = useState("");
  const [norma, setNorma] = useState(2000);
  const [yozuvlar, setYozuvlar] = useState<OvqatYozuv[] | null>(null);
  const [tanlangan, setTanlangan] = useState<OvqatYozuv | null>(null);
  const [versiya, setVersiya] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => setSana(sanaFormat(new Date())));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!sana) return;
    let bekor = false;
    (async () => {
      try {
        const { from, to } = kunOraligi(sana);
        const [pr, r] = await Promise.all([
          fetch("/api/profil"),
          fetch(`/api/ovqat?from=${from}&to=${to}`),
        ]);
        const [pd, d] = await Promise.all([
          pr.ok ? pr.json() : Promise.resolve(null),
          r.json(),
        ]);
        if (!bekor && pd?.profil?.kunlik_kaloriya) {
          setNorma(pd.profil.kunlik_kaloriya);
        }
        if (!bekor) setYozuvlar(r.ok ? d.yozuvlar : []);
      } catch {
        if (!bekor) setYozuvlar([]);
      }
    })();
    return () => {
      bekor = true;
    };
  }, [sana, versiya]);

  function kunSur(farq: number) {
    const [y, m, k] = sana.split("-").map(Number);
    setSana(sanaFormat(new Date(y, m - 1, k + farq)));
  }

  const list = yozuvlar ?? [];
  const jamiKal = list.reduce((s, y) => s + y.kaloriya, 0);
  const jamiOqsil = Math.round(list.reduce((s, y) => s + Number(y.oqsil), 0));
  const jamiYog = Math.round(list.reduce((s, y) => s + Number(y.yog), 0));
  const jamiUgl = Math.round(list.reduce((s, y) => s + Number(y.uglevod), 0));
  const oshdi = jamiKal > norma;

  return (
    <div className="min-h-full flex flex-col flex-1">
      <main className="mx-auto w-full max-w-[480px] flex-1 px-4 py-6 flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <h1 className="font-sarlavha text-2xl font-bold">{t.kundalik}</h1>
          <TilAlmashtirgich />
        </header>

        <section className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-3">
          <label className="text-xs text-matn-ikkinchi">{t.sanaTanlang}</label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => kunSur(-1)}
              className="h-11 w-11 rounded-kichik border border-chegara font-bold"
            >
              ‹
            </button>
            <input
              type="date"
              value={sana}
              onChange={(e) => e.target.value && setSana(e.target.value)}
              className="flex-1 h-11 px-3 rounded-kichik border-[1.5px] border-chegara bg-white text-matn"
            />
            <button
              type="button"
              onClick={() => kunSur(1)}
              className="h-11 w-11 rounded-kichik border border-chegara font-bold"
            >
              ›
            </button>
          </div>
        </section>

        <section className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <h2 className="font-sarlavha text-lg font-semibold">{sana}</h2>
            <b className={oshdi ? "text-xato" : "text-asosiy"}>
              {jamiKal} / {norma} {t.kkal}
            </b>
          </div>
          <p className="text-xs text-matn-ikkinchi">
            {t.oqsil} {jamiOqsil} {t.gramm} · {t.yog} {jamiYog} {t.gramm} ·{" "}
            {t.uglevod} {jamiUgl} {t.gramm}
          </p>
          {oshdi && (
            <div className="bg-[#fdecec] text-xato text-xs font-semibold rounded-kichik px-3 py-2">
              {t.oshdi}: +{jamiKal - norma} {t.kkal}
            </div>
          )}

          {yozuvlar === null ? (
            <p className="py-6 text-center text-sm text-matn-ikkinchi">
              {t.yuklanmoqda}
            </p>
          ) : yozuvlar.length === 0 ? (
            <p className="py-6 text-center text-sm text-matn-ikkinchi">
              {t.boshRoyxat}
            </p>
          ) : (
            <ul className="mt-1">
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
                    <div className="h-12 w-12 rounded-full bg-[#e4efe6] flex items-center justify-center text-xl flex-none">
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
