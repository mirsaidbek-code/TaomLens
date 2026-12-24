"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { brauzerSupabase } from "@/lib/supabase-client";
import { TilAlmashtirgich, useTil } from "@/components/TilProvider";

export default function KirishSahifa() {
  const { t } = useTil();
  const router = useRouter();
  const [rejim, setRejim] = useState<"kirish" | "royxat">("kirish");
  const [email, setEmail] = useState("");
  const [parol, setParol] = useState("");
  const [jarayon, setJarayon] = useState(false);
  const [xato, setXato] = useState("");
  const [xabar, setXabar] = useState("");

  async function googleKirish() {
    setJarayon(true);
    setXato("");
    try {
      const supabase = brauzerSupabase();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) throw error;
    } catch (e) {
      setXato(e instanceof Error ? e.message : "Xatolik");
      setJarayon(false);
    }
  }

  async function emailYuborish(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || parol.length < 6) {
      setXato("Email va kamida 6 belgili parol kiriting.");
      return;
    }
    setJarayon(true);
    setXato("");
    setXabar("");
    try {
      const supabase = brauzerSupabase();
      if (rejim === "kirish") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: parol,
        });
        if (error) throw error;
        router.push("/");
        router.refresh();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password: parol,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        if (data.session) {
          router.push("/profil");
          router.refresh();
        } else {
          setXabar(
            "Email manzilingizga tasdiqlash havolasi yuborildi. Uni ochib kiring.",
          );
        }
      }
    } catch (err) {
      setXato(err instanceof Error ? err.message : "Xatolik");
    } finally {
      setJarayon(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-[480px] flex-1 px-4 py-8 flex flex-col justify-center gap-4">
      <div className="flex items-center justify-between">
        <h1 className="font-sarlavha text-2xl font-bold">TaomLens</h1>
        <TilAlmashtirgich />
      </div>

      <p className="text-sm text-matn-ikkinchi">{t.shior}</p>

      <div className="bg-sirt rounded-orta p-4 shadow-[0_1px_3px_rgba(27,42,34,.08)] flex flex-col gap-3">
        <button
          type="button"
          onClick={googleKirish}
          disabled={jarayon}
          className="h-12 rounded-kichik border-[1.5px] border-asosiy text-asosiy font-semibold bg-sirt disabled:opacity-50"
        >
          {t.googleKirish}
        </button>

        <form onSubmit={emailYuborish} className="flex flex-col gap-3 pt-2 border-t border-chegara">
          <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
            {t.email}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="siz@pochta.uz"
              className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm text-matn-ikkinchi">
            {t.parol}
            <input
              type="password"
              required
              minLength={6}
              value={parol}
              onChange={(e) => setParol(e.target.value)}
              placeholder="••••••"
              className="h-12 px-3 rounded-kichik border-[1.5px] border-chegara text-matn bg-sirt focus:outline-none focus:border-asosiy"
            />
          </label>

          {xato && <p className="text-sm text-xato">{xato}</p>}
          {xabar && <p className="text-sm text-asosiy">{xabar}</p>}

          <button
            type="submit"
            disabled={jarayon}
            className="h-12 rounded-kichik bg-asosiy text-white font-semibold disabled:opacity-50 active:bg-asosiy-to"
          >
            {rejim === "kirish" ? t.kirish : t.royxatdanOtish}
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setRejim(rejim === "kirish" ? "royxat" : "kirish");
            setXato("");
            setXabar("");
          }}
          className="text-sm font-semibold text-asosiy py-1"
        >
          {rejim === "kirish" ? t.royxatdanOtish : t.kirish}
        </button>
      </div>

      <p className="text-xs text-matn-ikkinchi leading-relaxed">
        {t.taxminiyOgoh} {t.rozilikMatn}{" "}
        <Link href="/maxfiylik" className="text-asosiy underline">
          {t.maxfiylikSiyosati}
        </Link>
      </p>
    </main>
  );
}
