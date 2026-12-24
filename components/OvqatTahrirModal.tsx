"use client";

import { useState } from "react";
import { useTil } from "./TilProvider";

export type OvqatYozuv = {
  id: string;
  nomi: string;
  gramm: number | null;
  kaloriya: number;
  oqsil: number;
  yog: number;
  uglevod: number;
  vaqt: string;
  rasm_korinish?: string | null;
  tarkib?: {
    id?: string;
    nomi: string;
    gramm: number;
    kaloriya: number;
    oqsil: number;
    yog: number;
    uglevod: number;
  }[];
};

type Props = {
  yozuv: OvqatYozuv;
  onYopish: () => void;
  onYangilandi: () => void;
};

export function OvqatTahrirModal({ yozuv, onYopish, onYangilandi }: Props) {
  const { t } = useTil();
  const [nomi, setNomi] = useState(yozuv.nomi);
  const [gramm, setGramm] = useState(String(yozuv.gramm ?? 0));
  const [kaloriya, setKaloriya] = useState(String(yozuv.kaloriya));
  const [oqsil, setOqsil] = useState(String(yozuv.oqsil));
  const [yog, setYog] = useState(String(yozuv.yog));
  const [uglevod, setUglevod] = useState(String(yozuv.uglevod));
  const [jarayon, setJarayon] = useState(false);
  const [xato, setXato] = useState("");

  async function saqla() {
    setJarayon(true);
    setXato("");
    try {
      const r = await fetch(`/api/ovqat/${yozuv.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nomi,
          gramm: Number(gramm) || 0,
          kaloriya: Number(kaloriya) || 0,
          oqsil: Number(oqsil) || 0,
          yog: Number(yog) || 0,
          uglevod: Number(uglevod) || 0,
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.xato || "Xatolik");
      onYangilandi();
      onYopish();
    } catch (e) {
      setXato(e instanceof Error ? e.message : "Xatolik");
    } finally {
      setJarayon(false);
    }
  }

  async function ochir() {
    setJarayon(true);
    setXato("");
    try {
      const r = await fetch(`/api/ovqat/${yozuv.id}`, { method: "DELETE" });
      if (!r.ok) throw new Error((await r.json()).xato || "Xatolik");
      onYangilandi();
      onYopish();
    } catch (e) {
      setXato(e instanceof Error ? e.message : "Xatolik");
    } finally {
      setJarayon(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-4">
      <div className="bg-sirt w-full max-w-[460px] rounded-orta p-4 flex flex-col gap-3 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="font-sarlavha text-lg font-bold">{t.tahrirlash}</h2>
          <button
            type="button"
            onClick={onYopish}
            className="text-sm font-semibold text-matn-ikkinchi px-2 py-1"
          >
            ✕
          </button>
        </div>

        {yozuv.rasm_korinish && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={yozuv.rasm_korinish}
            alt={yozuv.nomi}
            className="h-40 w-full object-cover rounded-kichik"
          />
        )}

        <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
          {t.taomNomi}
          <input
            value={nomi}
            onChange={(e) => setNomi(e.target.value)}
            className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-white"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
            {t.porsiya} ({t.gramm})
            <input
              type="number"
              min={0}
              value={gramm}
              onChange={(e) => setGramm(e.target.value)}
              className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-white"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
            {t.kkal}
            <input
              type="number"
              min={0}
              value={kaloriya}
              onChange={(e) => setKaloriya(e.target.value)}
              className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-white"
            />
          </label>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <label className="flex flex-col gap-1 text-xs text-matn-ikkinchi">
            {t.oqsil} ({t.gramm})
            <input
              type="number"
              min={0}
              value={oqsil}
              onChange={(e) => setOqsil(e.target.value)}
              className="h-11 px-2.5 rounded-kichik border-[1.5px] border-chegara text-matn bg-white text-sm"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-matn-ikkinchi">
            {t.yog} ({t.gramm})
            <input
              type="number"
              min={0}
              value={yog}
              onChange={(e) => setYog(e.target.value)}
              className="h-11 px-2.5 rounded-kichik border-[1.5px] border-chegara text-matn bg-white text-sm"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-matn-ikkinchi">
            {t.uglevod} ({t.gramm})
            <input
              type="number"
              min={0}
              value={uglevod}
              onChange={(e) => setUglevod(e.target.value)}
              className="h-11 px-2.5 rounded-kichik border-[1.5px] border-chegara text-matn bg-white text-sm"
            />
          </label>
        </div>

        {yozuv.tarkib && yozuv.tarkib.length > 0 && (
          <div className="border-t border-chegara pt-2">
            <p className="text-xs font-semibold text-matn-ikkinchi mb-1">
              {t.tarkib}
            </p>
            <ul className="text-xs text-matn-ikkinchi flex flex-col gap-1">
              {yozuv.tarkib.map((q, i) => (
                <li key={q.id || i} className="flex justify-between">
                  <span>
                    {q.nomi} ({q.gramm} {t.gramm})
                  </span>
                  <span>
                    {q.kaloriya} {t.kkal}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {xato && <p className="text-sm text-xato">{xato}</p>}

        <button
          type="button"
          onClick={saqla}
          disabled={jarayon}
          className="h-12 rounded-kichik bg-asosiy text-white font-semibold disabled:opacity-50 active:bg-asosiy-to"
        >
          {jarayon ? t.saqlanmoqda : t.saqlash}
        </button>
        <button
          type="button"
          onClick={ochir}
          disabled={jarayon}
          className="h-12 rounded-kichik border-[1.5px] border-xato text-xato font-semibold bg-white disabled:opacity-50"
        >
          {t.ochirish}
        </button>
      </div>
    </div>
  );
}
