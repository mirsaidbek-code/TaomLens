"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaOrnatish() {
  const [taklif, setTaklif] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const tingla = (e: Event) => {
      e.preventDefault();
      setTaklif(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", tingla);
    return () => window.removeEventListener("beforeinstallprompt", tingla);
  }, []);

  if (!taklif) return null;

  async function ornat() {
    if (!taklif) return;
    await taklif.prompt();
    await taklif.userChoice;
    setTaklif(null);
  }

  return (
    <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] max-w-[448px] bg-sirt border border-chegara rounded-orta p-3 shadow-lg flex items-center justify-between gap-3">
      <div className="text-xs text-matn">
        <b className="block font-semibold">TaomLens ilovasini o&apos;rnating</b>
        <span className="text-matn-ikkinchi">Telefoningiz bosh ekraniga</span>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={ornat}
          className="h-9 px-3 rounded-kichik bg-asosiy text-white text-xs font-semibold"
        >
          O&apos;rnatish
        </button>
        <button
          type="button"
          onClick={() => setTaklif(null)}
          aria-label="Yopish"
          className="h-9 w-8 text-matn-ikkinchi text-sm"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
