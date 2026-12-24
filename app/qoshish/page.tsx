"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { TahlilNatija } from "@/lib/gemini";
import { useTil } from "@/components/TilProvider";
import { MavzuTugma } from "@/components/MavzuProvider";

async function kichraytir(fayl: File, maks = 1024): Promise<File> {
  const bitmap = await createImageBitmap(fayl);
  const olcham = Math.min(1, maks / Math.max(bitmap.width, bitmap.height));
  const kanvas = document.createElement("canvas");
  kanvas.width = Math.round(bitmap.width * olcham);
  kanvas.height = Math.round(bitmap.height * olcham);
  kanvas.getContext("2d")!.drawImage(bitmap, 0, 0, kanvas.width, kanvas.height);
  const blob = await new Promise<Blob | null>((r) =>
    kanvas.toBlob(r, "image/jpeg", 0.85),
  );
  if (!blob) return fayl;
  return new File([blob], "ovqat.jpg", { type: "image/jpeg" });
}

export default function QoshishSahifa() {
  const { til, t } = useTil();
  const router = useRouter();
  const kameraRef = useRef<HTMLInputElement>(null);
  const galereyaRef = useRef<HTMLInputElement>(null);

  const [rasm, setRasm] = useState<File | null>(null);
  const [kichikRasm, setKichikRasm] = useState<File | null>(null);
  const [korinish, setKorinish] = useState("");
  const [tahlilJarayoni, setTahlilJarayoni] = useState(false);
  const [xato, setXato] = useState("");

  const [asos, setAsos] = useState<TahlilNatija | null>(null);
  const [nomi, setNomi] = useState("");
  const [gramm, setGramm] = useState("0");
  const [kaloriya, setKaloriya] = useState("0");
  const [oqsil, setOqsil] = useState("0");
  const [yog, setYog] = useState("0");
  const [uglevod, setUglevod] = useState("0");
  const [topilmadi, setTopilmadi] = useState(false);
  const [saqlanmoqda, setSaqlanmoqda] = useState(false);

  function faylTanlandi(f: File | undefined) {
    if (!f) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(f.type)) {
      setXato("Faqat JPG, PNG yoki WebP rasm yuklang.");
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      setXato("Rasm juda katta.");
      return;
    }
    setXato("");
    setAsos(null);
    setTopilmadi(false);
    setRasm(f);
    setKorinish(URL.createObjectURL(f));
  }

  async function tahlilQil() {
    if (!rasm) return;
    setTahlilJarayoni(true);
    setXato("");
    try {
      const k = await kichraytir(rasm);
      setKichikRasm(k);
      const forma = new FormData();
      forma.append("rasm", k);
      forma.append("til", til);
      const r = await fetch("/api/tahlil", { method: "POST", body: forma });
      const d = await r.json();
      if (!r.ok) throw new Error(d.xato || t.aiXato);
      const n = d as TahlilNatija;
      setAsos(n);
      setTopilmadi(!n.topildi);
      setNomi(n.nomi);
      setGramm(String(n.gramm));
      setKaloriya(String(n.kaloriya));
      setOqsil(String(n.oqsil));
      setYog(String(n.yog));
      setUglevod(String(n.uglevod));
    } catch (e) {
      setXato(e instanceof Error ? e.message : t.aiXato);
    } finally {
      setTahlilJarayoni(false);
    }
  }

  function porsiyaQolla(koeff: number) {
    if (!asos) return;
    setGramm(String(Math.round(asos.gramm * koeff)));
    setKaloriya(String(Math.round(asos.kaloriya * koeff)));
    setOqsil(String(Math.round(asos.oqsil * koeff)));
    setYog(String(Math.round(asos.yog * koeff)));
    setUglevod(String(Math.round(asos.uglevod * koeff)));
  }

  function grammOzgardi(yangi: string) {
    setGramm(yangi);
    if (!asos || asos.gramm <= 0) return;
    const g = Number(yangi);
    if (!Number.isFinite(g) || g < 0) return;
    const f = g / asos.gramm;
    setKaloriya(String(Math.round(asos.kaloriya * f)));
    setOqsil(String(Math.round(asos.oqsil * f)));
    setYog(String(Math.round(asos.yog * f)));
    setUglevod(String(Math.round(asos.uglevod * f)));
  }

  async function saqla() {
    if (!nomi.trim()) {
      setXato("Taom nomini kiriting.");
      return;
    }
    setSaqlanmoqda(true);
    setXato("");
    try {
      const forma = new FormData();
      forma.append(
        "malumot",
        JSON.stringify({
          nomi: nomi.trim(),
          gramm: Number(gramm) || 0,
          kaloriya: Number(kaloriya) || 0,
          oqsil: Number(oqsil) || 0,
          yog: Number(yog) || 0,
          uglevod: Number(uglevod) || 0,
          tarkib: asos?.tarkib ?? [],
        }),
      );
      if (kichikRasm) forma.append("rasm", kichikRasm);

      const r = await fetch("/api/ovqat", { method: "POST", body: forma });
      const d = await r.json();
      if (!r.ok) throw new Error(d.xato || "Saqlab bo'lmadi.");
      router.push("/");
      router.refresh();
    } catch (e) {
      setXato(e instanceof Error ? e.message : "Saqlab bo'lmadi.");
    } finally {
      setSaqlanmoqda(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-[480px] flex-1 px-4 py-6 flex flex-col gap-4">
      <header className="flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold text-asosiy">
          ← {t.orqaga}
        </Link>
        <h1 className="font-sarlavha text-xl font-bold">{t.ovqatQoshish}</h1>
        <MavzuTugma />
      </header>

      <div className="h-44 rounded-orta bg-rasm-fon overflow-hidden flex items-center justify-center text-5xl">
        {korinish ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={korinish}
            alt="Tanlangan ovqat"
            className="h-full w-full object-cover"
          />
        ) : (
          "📷"
        )}
      </div>

      {!asos ? (
        <section className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-3">
          <p className="text-xs text-matn-ikkinchi">{t.maslahatRasm}</p>

          <input
            ref={kameraRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            capture="environment"
            className="hidden"
            onChange={(e) => faylTanlandi(e.target.files?.[0])}
          />
          <input
            ref={galereyaRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => faylTanlandi(e.target.files?.[0])}
          />

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => kameraRef.current?.click()}
              className="h-12 rounded-kichik border-[1.5px] border-asosiy text-asosiy font-semibold bg-sirt text-sm"
            >
              {t.rasmOlish}
            </button>
            <button
              type="button"
              onClick={() => galereyaRef.current?.click()}
              className="h-12 rounded-kichik border-[1.5px] border-asosiy text-asosiy font-semibold bg-sirt text-sm"
            >
              {t.rasmTanlash}
            </button>
          </div>

          <button
            type="button"
            onClick={tahlilQil}
            disabled={!rasm || tahlilJarayoni}
            className="h-12 rounded-kichik bg-asosiy text-white font-semibold disabled:opacity-50 active:bg-asosiy-to"
          >
            {tahlilJarayoni ? t.tahlilJarayoni : t.tahlilQilish}
          </button>

          {xato && (
            <div className="bg-xato-fon rounded-kichik p-3 flex flex-col gap-2">
              <p className="text-sm text-xato">{xato}</p>
              <Link
                href="/qolda"
                className="text-sm font-semibold text-asosiy underline"
              >
                {t.qoldaKiritish}
              </Link>
            </div>
          )}

          <Link
            href="/qolda"
            className="text-center text-sm font-semibold text-asosiy py-1"
          >
            {t.qoldaKiritish}
          </Link>
        </section>
      ) : (
        <section className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-3">
          {topilmadi && (
            <p className="text-sm text-xato bg-xato-fon rounded-kichik p-2.5">
              {t.taomTopilmadi}
            </p>
          )}

          <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
            {t.taomNomi}
            <input
              value={nomi}
              onChange={(e) => setNomi(e.target.value)}
              className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
            />
          </label>

          {asos.gramm > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {[0.5, 1, 1.5, 2].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => porsiyaQolla(k)}
                  className="h-9 rounded-kichik border border-chegara text-xs font-semibold text-matn hover:border-asosiy"
                >
                  {k}x
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
              {t.porsiya} ({t.gramm})
              <input
                type="number"
                min={0}
                value={gramm}
                onChange={(e) => grammOzgardi(e.target.value)}
                className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
              {t.kkal}
              <input
                type="number"
                min={0}
                value={kaloriya}
                onChange={(e) => setKaloriya(e.target.value)}
                className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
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
                className="h-11 px-2.5 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt text-sm"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-matn-ikkinchi">
              {t.yog} ({t.gramm})
              <input
                type="number"
                min={0}
                value={yog}
                onChange={(e) => setYog(e.target.value)}
                className="h-11 px-2.5 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt text-sm"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-matn-ikkinchi">
              {t.uglevod} ({t.gramm})
              <input
                type="number"
                min={0}
                value={uglevod}
                onChange={(e) => setUglevod(e.target.value)}
                className="h-11 px-2.5 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt text-sm"
              />
            </label>
          </div>

          {asos.tarkib.length > 0 && (
            <div className="border-t border-chegara pt-2">
              <p className="text-xs font-semibold text-matn-ikkinchi mb-1">
                {t.tarkib}
              </p>
              <ul className="text-xs text-matn-ikkinchi flex flex-col gap-1">
                {asos.tarkib.map((q, i) => (
                  <li key={i} className="flex justify-between">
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

          <p className="text-xs text-matn-ikkinchi">{t.taxminiyOgoh}</p>
          {xato && <p className="text-sm text-xato">{xato}</p>}

          <button
            type="button"
            onClick={saqla}
            disabled={saqlanmoqda}
            className="h-12 rounded-kichik bg-asosiy text-white font-semibold disabled:opacity-50 active:bg-asosiy-to"
          >
            {saqlanmoqda ? t.saqlanmoqda : t.saqlash}
          </button>
          <button
            type="button"
            onClick={() => setAsos(null)}
            className="h-12 rounded-kichik border-[1.5px] border-chegara text-matn-ikkinchi font-semibold bg-sirt"
          >
            {t.qaytaUrinish}
          </button>
        </section>
      )}
    </main>
  );
}
