"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useTil } from "@/components/TilProvider";
import { MavzuTugma } from "@/components/MavzuProvider";

export default function QoldaSahifa() {
  const { til, t } = useTil();
  const router = useRouter();
  const [nomi, setNomi] = useState("");
  const [gramm, setGramm] = useState("250");
  const [kaloriya, setKaloriya] = useState("");
  const [oqsil, setOqsil] = useState("");
  const [yog, setYog] = useState("");
  const [uglevod, setUglevod] = useState("");
  const [hisobJarayon, setHisobJarayon] = useState(false);
  const [jarayon, setJarayon] = useState(false);
  const [xato, setXato] = useState("");

  async function aiHisobla() {
    const g = Number(gramm);
    if (!nomi.trim() || !Number.isFinite(g) || g <= 0) {
      setXato("Avval taom nomi va grammini kiriting.");
      return;
    }
    setHisobJarayon(true);
    setXato("");
    try {
      const r = await fetch("/api/tahlil/matn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nomi: nomi.trim(), gramm: g, til }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.xato || "Hisoblab bo'lmadi.");
      setKaloriya(String(d.kaloriya));
      setOqsil(String(d.oqsil));
      setYog(String(d.yog));
      setUglevod(String(d.uglevod));
    } catch (err) {
      setXato(err instanceof Error ? err.message : "Xatolik");
    } finally {
      setHisobJarayon(false);
    }
  }

  async function saqla(e: FormEvent) {
    e.preventDefault();
    if (!nomi.trim() || !kaloriya) {
      setXato("Taom nomi va kaloriyasini kiriting.");
      return;
    }
    setJarayon(true);
    setXato("");
    try {
      const r = await fetch("/api/ovqat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nomi: nomi.trim(),
          gramm: Number(gramm) || 0,
          kaloriya: Number(kaloriya) || 0,
          oqsil: Number(oqsil) || 0,
          yog: Number(yog) || 0,
          uglevod: Number(uglevod) || 0,
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.xato || "Saqlab bo'lmadi.");
      router.push("/");
      router.refresh();
    } catch (err) {
      setXato(err instanceof Error ? err.message : "Xatolik");
    } finally {
      setJarayon(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-[480px] flex-1 px-4 py-6 flex flex-col gap-4">
      <header className="flex items-center justify-between">
        <Link href="/qoshish" className="text-sm font-semibold text-asosiy">
          ← {t.orqaga}
        </Link>
        <h1 className="font-sarlavha text-xl font-bold">{t.qoldaKiritish}</h1>
        <MavzuTugma />
      </header>

      <form
        onSubmit={saqla}
        className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-3"
      >
        <div className="grid grid-cols-[1fr_110px] gap-3">
          <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
            {t.taomNomi}
            <input
              required
              value={nomi}
              onChange={(e) => setNomi(e.target.value)}
              placeholder="Osh"
              className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
            {t.porsiya} ({t.gramm})
            <input
              type="number"
              min={1}
              value={gramm}
              onChange={(e) => setGramm(e.target.value)}
              className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={aiHisobla}
          disabled={hisobJarayon || !nomi.trim() || !gramm}
          className="h-12 rounded-kichik border-[1.5px] border-asosiy text-asosiy font-semibold bg-sirt disabled:opacity-50"
        >
          {hisobJarayon ? t.hisoblanmoqda : t.aiHisoblash}
        </button>

        <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
          {t.kkal}
          <input
            type="number"
            min={0}
            required
            value={kaloriya}
            onChange={(e) => setKaloriya(e.target.value)}
            className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
          />
        </label>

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

        <p className="text-xs text-matn-ikkinchi">{t.taxminiyOgoh}</p>
        {xato && <p className="text-sm text-xato">{xato}</p>}

        <button
          type="submit"
          disabled={jarayon}
          className="h-12 rounded-kichik bg-asosiy text-white font-semibold disabled:opacity-50 active:bg-asosiy-to"
        >
          {jarayon ? t.saqlanmoqda : t.saqlash}
        </button>
      </form>
    </main>
  );
}
