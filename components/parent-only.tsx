"use client";

import Link from "next/link";
import { useRef } from "react";
import { usePrefs } from "./prefs";

/** Yalnız valideynlər üçün olan səhifələr: Uşaq gözündə məzmun göstərilmir */
export function ParentOnly({ children }: { children: React.ReactNode }) {
  const { mode, lang, switchMode } = usePrefs();
  const ref = useRef<HTMLButtonElement>(null);
  if (mode === "parent") return <>{children}</>;
  const az = lang === "az";
  return (
    <section className="paper grid min-h-[70vh] place-items-center px-4 py-20 text-center">
      <div className="max-w-md">
        <span className="inline-block animate-float text-7xl">🔍</span>
        <h1 className="mt-5 text-4xl">{az ? "Bu səhifə böyüklər üçündür" : "Эта страница для взрослых"}</h1>
        <p className="mt-3 text-olive/75">
          {az ? "Gəl, oyunlara qayıdaq! Valideynin bu səhifəyə Valideyn gözü ilə baxa bilər." : "Давай вернёмся к играм! Родители могут открыть её в режиме «Родитель»."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/kesf-oyunlari" className="rounded-full bg-terra px-7 py-3.5 font-bold text-white shadow-soft hover:bg-terra-dark">
            {az ? "Oyunlara get 🎮" : "К играм 🎮"}
          </Link>
          <button
            ref={ref}
            type="button"
            onClick={() => switchMode("parent", ref.current)}
            className="rounded-full border-2 border-olive/15 bg-paper px-7 py-3.5 font-bold text-olive"
          >
            {az ? "Valideyn gözü ilə bax" : "Открыть для родителей"}
          </button>
        </div>
      </div>
    </section>
  );
}
