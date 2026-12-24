"use client";

import { useEffect } from "react";

export default function XatoSahifa({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    fetch("/api/xato", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        xabar: error.message || "Noma'lum xato",
        manzil: window.location.pathname,
      }),
    }).catch(() => {});
  }, [error]);

  return (
    <main className="mx-auto w-full max-w-[480px] flex-1 px-4 py-12 flex flex-col items-center justify-center gap-4 text-center">
      <h1 className="font-sarlavha text-2xl font-bold">Xatolik yuz berdi</h1>
      <p className="text-sm text-matn-ikkinchi">
        Sahifani ochishda kutilmagan xato bo&apos;ldi. Qayta urinib ko&apos;ring.
      </p>
      <button
        type="button"
        onClick={reset}
        className="h-12 px-6 rounded-kichik bg-asosiy text-white font-semibold"
      >
        Qayta urinish
      </button>
    </main>
  );
}
