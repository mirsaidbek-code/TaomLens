"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { LUGAT, type Lugat, type Til } from "@/lib/til";
import { MavzuTugma } from "./MavzuProvider";

type TilKontekst = {
  til: Til;
  setTil: (t: Til) => void;
  t: Lugat;
};

const Kontekst = createContext<TilKontekst>({
  til: "uz",
  setTil: () => {},
  t: LUGAT.uz,
});

const SAQLASH_KALIT = "taomlens_til";

export function TilProvider({ children }: { children: ReactNode }) {
  const [til, setTilState] = useState<Til>("uz");

  useEffect(() => {
    try {
      const saqlangan = window.localStorage.getItem(SAQLASH_KALIT);
      if (saqlangan === "uz" || saqlangan === "ru" || saqlangan === "en") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTilState(saqlangan);
      }
    } catch {
      /* jim */
    }
  }, []);

  function setTil(yangi: Til) {
    setTilState(yangi);
    try {
      window.localStorage.setItem(SAQLASH_KALIT, yangi);
    } catch {
      /* jim */
    }
  }

  return (
    <Kontekst.Provider value={{ til, setTil, t: LUGAT[til] }}>
      {children}
    </Kontekst.Provider>
  );
}

export function useTil() {
  return useContext(Kontekst);
}

export function TilAlmashtirgich() {
  const { til, setTil } = useTil();
  const tillar: Til[] = ["uz", "ru", "en"];
  return (
    <div className="flex items-center gap-1.5">
      <MavzuTugma />
      <div className="flex gap-1" role="group" aria-label="Til">
        {tillar.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setTil(k)}
            className={`px-2 py-1 rounded-lg text-xs font-semibold border transition-colors ${
              til === k
                ? "bg-asosiy text-white border-asosiy"
                : "bg-sirt text-matn-ikkinchi border-chegara"
            }`}
          >
            {k.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
