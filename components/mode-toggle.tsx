"use client";

import { useRef } from "react";
import { ui } from "@/lib/i18n";
import { usePrefs } from "./prefs";

/** "İki göz" açarı: Uşaq gözü ↔ Valideyn gözü */
export function ModeToggle({ compact = false }: { compact?: boolean }) {
  const { mode, lang, switchMode } = usePrefs();
  const ref = useRef<HTMLDivElement>(null);
  const kid = mode === "kid";

  return (
    <div
      ref={ref}
      role="radiogroup"
      aria-label={ui.modeLabel[lang]}
      className="relative inline-flex shrink-0 items-center rounded-full bg-sand p-1 ring-1 ring-olive/10"
    >
      {/* sürüşən günəş-lens fonu */}
      <span
        aria-hidden
        className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full shadow-soft transition-all duration-500 ease-[cubic-bezier(.3,1.4,.5,1)] ${
          kid ? "left-1 bg-sun" : "left-[calc(50%+0px)] bg-grape"
        }`}
      />
      {(["kid", "parent"] as const).map((m) => {
        const active = mode === m;
        return (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => switchMode(m, ref.current)}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full font-bold whitespace-nowrap transition-colors ${
              compact ? "w-[7.9rem] px-2 py-1.5 text-xs" : "w-[9.4rem] px-3 py-2 text-sm"
            } ${active ? (m === "kid" ? "text-ink" : "text-white") : "text-olive/70 hover:text-olive"}`}
          >
            <span aria-hidden className={active && m === "kid" ? "inline-block animate-wiggle" : "inline-block"}>
              {m === "kid" ? <LensIcon /> : <EyeIcon />}
            </span>
            {m === "kid" ? ui.kidEye[lang] : ui.parentEye[lang]}
          </button>
        );
      })}
    </div>
  );
}

export function LangSwitch() {
  const { lang, setLang } = usePrefs();
  return (
    <div className="inline-flex shrink-0 rounded-full bg-sand p-1 text-xs font-bold ring-1 ring-olive/10">
      {(["az", "ru"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1.5 uppercase transition ${
            lang === l ? "bg-paper text-grape shadow-soft" : "text-olive/60 hover:text-olive"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function LensIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="M13 13l4.5 4.5" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M1.5 10s3-5.5 8.5-5.5S18.5 10 18.5 10s-3 5.5-8.5 5.5S1.5 10 1.5 10Z" />
      <circle cx="10" cy="10" r="2.6" fill="currentColor" />
    </svg>
  );
}
