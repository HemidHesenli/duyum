"use client";

import Link from "next/link";
import type { L } from "@/lib/types";
import { ui } from "@/lib/i18n";
import { usePrefs } from "./prefs";

/** Daxili səhifələrin başlığı: rejimə görə mətn və rəng dəyişir */
export function PageHead({
  kid,
  parent,
  crumbs = [],
}: {
  kid: { title: L; text: L; emoji?: string };
  parent: { title: L; text: L };
  crumbs?: { href: string; label: L }[];
}) {
  const { mode, lang } = usePrefs();
  const isKid = mode === "kid";
  const c = isKid ? kid : parent;
  return (
    <section className={`relative overflow-hidden ${isKid ? "bg-sun-soft" : "bg-grape-soft"}`}>
      {isKid ? (
        <>
          <span aria-hidden className="absolute top-8 right-[8%] h-28 w-28 rounded-full border-[10px] border-sun/70" />
          <span aria-hidden className="absolute -bottom-10 left-[6%] h-40 w-40 rounded-full bg-sun/30" />
        </>
      ) : (
        <span aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full border-[28px] border-grape/10" />
      )}
      <div className="relative mx-auto max-w-[1240px] px-4 pt-10 pb-14 sm:px-6 sm:pt-12 sm:pb-16">
        <nav aria-label="breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-olive/60">
          <Link href="/" className="hover:text-olive">{ui.nav.home[lang]}</Link>
          {crumbs.map((cr) => (
            <span key={cr.href} className="flex items-center gap-1.5">
              <span aria-hidden>/</span>
              <Link href={cr.href} className="hover:text-olive">{cr.label[lang]}</Link>
            </span>
          ))}
        </nav>
        <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
          {isKid && kid.emoji && <span aria-hidden className="mr-3 inline-block animate-float">{kid.emoji}</span>}
          {c.title[lang]}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-olive/80 sm:text-lg">{c.text[lang]}</p>
      </div>
    </section>
  );
}
