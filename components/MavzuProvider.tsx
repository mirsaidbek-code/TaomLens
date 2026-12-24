"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Mavzu = "light" | "dark";

type MavzuKontekst = {
  mavzu: Mavzu;
  almashtir: () => void;
  setMavzu: (m: Mavzu) => void;
};

const Kontekst = createContext<MavzuKontekst>({
  mavzu: "light",
  almashtir: () => {},
  setMavzu: () => {},
});

const KALIT = "taomlens_mavzu";

export function MavzuProvider({ children }: { children: ReactNode }) {
  const [mavzu, setMavzuState] = useState<Mavzu>("light");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saqlangan = window.localStorage.getItem(KALIT);
        const tizim = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
        const joriy: Mavzu =
          saqlangan === "dark" || saqlangan === "light" ? saqlangan : tizim;
        setMavzuState(joriy);
        document.documentElement.classList.toggle("dark", joriy === "dark");
      } catch {
        /* jim */
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  function setMavzu(yangi: Mavzu) {
    setMavzuState(yangi);
    document.documentElement.classList.toggle("dark", yangi === "dark");
    try {
      window.localStorage.setItem(KALIT, yangi);
    } catch {
      /* jim */
    }
  }

  function almashtir() {
    setMavzu(mavzu === "dark" ? "light" : "dark");
  }

  return (
    <Kontekst.Provider value={{ mavzu, almashtir, setMavzu }}>
      {children}
    </Kontekst.Provider>
  );
}

export function useMavzu() {
  return useContext(Kontekst);
}

export function MavzuTugma() {
  const { mavzu, almashtir } = useMavzu();
  return (
    <button
      type="button"
      onClick={almashtir}
      aria-label={mavzu === "dark" ? "Yorug' mavzu" : "Qorong'i mavzu"}
      title={mavzu === "dark" ? "Yorug' mavzu" : "Qorong'i mavzu"}
      className="h-7 w-7 rounded-lg border border-chegara bg-sirt text-matn flex items-center justify-center text-sm transition-colors"
    >
      {mavzu === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
