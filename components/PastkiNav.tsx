"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTil } from "./TilProvider";

export function PastkiNav() {
  const path = usePathname();
  const { t } = useTil();

  const bandlar = [
    { href: "/", nom: t.bugun },
    { href: "/kundalik", nom: t.kundalik },
    { href: "/profil", nom: t.profil },
  ];

  return (
    <nav className="sticky bottom-0 z-10 bg-sirt border-t border-chegara">
      <div className="mx-auto max-w-[480px] grid grid-cols-3">
        {bandlar.map((b) => {
          const faol = path === b.href;
          return (
            <Link
              key={b.href}
              href={b.href}
              className={`py-3 text-center text-sm font-semibold transition-colors ${
                faol ? "text-asosiy" : "text-matn-ikkinchi"
              }`}
            >
              {b.nom}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
