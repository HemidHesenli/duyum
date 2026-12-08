"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import type { Lang, Mode } from "@/lib/types";

type Prefs = {
  mode: Mode;
  lang: Lang;
  /** Rejimi dəyişir; `origin` verilərsə, lens oradan açılır */
  switchMode: (next: Mode, origin?: HTMLElement | null) => void;
  setLang: (lang: Lang) => void;
};

const PrefsContext = createContext<Prefs | null>(null);

const YEAR = 60 * 60 * 24 * 365;

function saveCookie(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=${YEAR}; samesite=lax`;
}

export function PrefsProvider({
  initialMode,
  initialLang,
  children,
}: {
  initialMode: Mode;
  initialLang: Lang;
  children: React.ReactNode;
}) {
  const [mode, setModeState] = useState<Mode>(initialMode);
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [lens, setLens] = useState<{ x: number; y: number; r: number } | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  const switchMode = useCallback(
    (next: Mode, origin?: HTMLElement | null) => {
      if (next === mode) return;
      saveCookie("duyum-mode", next);
      const apply = () => setModeState(next);

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduce) {
        apply();
        return;
      }

      // Lens düymədən açılır: mərkəz və ekranın ən uzaq küncünə qədər radius
      const root = document.documentElement;
      const r = origin?.getBoundingClientRect();
      const x = r ? r.left + r.width / 2 : window.innerWidth / 2;
      const y = r ? r.top + r.height / 2 : 0;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      root.style.setProperty("--lens-x", `${x}px`);
      root.style.setProperty("--lens-y", `${y}px`);
      root.style.setProperty("--lens-r", `${radius}px`);

      const vt = document.startViewTransition(() => {
        flushSync(() => {
          apply();
          setLens({ x, y, r: radius });
        });
      });
      vt.finished.finally(() => setLens(null));
    },
    [mode],
  );

  const setLang = useCallback((next: Lang) => {
    saveCookie("duyum-lang", next);
    setLangState(next);
  }, []);

  return (
    <PrefsContext.Provider value={{ mode, lang, switchMode, setLang }}>
      {children}
      {lens && (
        <div
          aria-hidden
          className="pointer-events-none fixed z-[100] rounded-full border-[14px] border-sun"
          style={{
            left: lens.x - lens.r,
            top: lens.y - lens.r,
            width: lens.r * 2,
            height: lens.r * 2,
            viewTransitionName: "lens-ring",
            boxShadow: "0 0 0 6px rgba(168,107,67,0.35), inset 0 0 60px rgba(246,195,67,0.45)",
          }}
        />
      )}
    </PrefsContext.Provider>
  );
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs PrefsProvider içində işlənməlidir");
  return ctx;
}
