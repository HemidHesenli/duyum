"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ui } from "@/lib/i18n";
import type { SiteInfo } from "@/lib/types";
import { LangSwitch, ModeToggle } from "./mode-toggle";
import { usePrefs } from "./prefs";
import { ButtonLink, Logo, PhoneIcon } from "./ui";

/** `kid: false` olan səhifələr yalnız Valideyn gözündə menyuda görünür */
export const navItems = [
  { href: "/", label: ui.nav.home, kid: true },
  { href: "/xidmetler", label: ui.nav.services, kid: false },
  { href: "/mutexessisler", label: ui.nav.specialists, kid: true },
  { href: "/kesf-oyunlari", label: ui.nav.games, kid: true },
  { href: "/haqqimizda", label: ui.nav.about, kid: false },
  { href: "/elaqe", label: ui.nav.contact, kid: false },
];

export function useNavItems() {
  const { mode } = usePrefs();
  return navItems.filter((n) => mode === "parent" || n.kid);
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header({ site }: { site: SiteInfo }) {
  const { lang } = usePrefs();
  const items = useNavItems();
  const pathname = usePathname();
  // Menyu açıldığı səhifədə açıq qalır; başqa səhifəyə keçəndə özü bağlanır
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      {/* Güvən zolağı: hər iki rejimdə görünür */}
      <div className="bg-olive text-cream">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-1.5 text-xs sm:px-6">
          <p className="truncate">
            <span aria-hidden className="mr-1.5 text-sun">✦</span>
            {ui.trust[lang]}
          </p>
          <div className="flex shrink-0 items-center gap-3">
            <a href={`tel:${site.phone}`} className="hidden items-center gap-1.5 font-bold hover:text-sun sm:inline-flex">
              <PhoneIcon className="h-3.5 w-3.5" />
              {site.phoneDisplay}
            </a>
            <LangSwitch />
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-olive/8 bg-cream/85 backdrop-blur-md">
        <div className="mx-auto flex h-[4.25rem] max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="Duyum" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden xl:block" aria-label={ui.pages[lang]}>
            <ul className="flex items-center gap-1">
              {items.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative rounded-full px-3 py-2 text-[0.92rem] whitespace-nowrap transition ${
                        active ? "font-bold text-grape" : "text-olive/80 hover:bg-sand hover:text-olive"
                      }`}
                    >
                      {item.label[lang]}
                      {active && (
                        <span aria-hidden className="absolute inset-x-3 -bottom-0.5 h-1 rounded-full bg-sun" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ModeToggle compact />
            </div>
            <ButtonLink href="/qebul" className="hidden !px-5 !py-2.5 lg:inline-flex">
              {ui.cta[lang]}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpenOn(open ? null : pathname)}
              aria-expanded={open}
              aria-label={open ? ui.close[lang] : ui.menu[lang]}
              className="grid h-11 w-11 place-items-center rounded-full bg-sand text-olive xl:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Telefonda açar ayrıca sətirdə */}
        <div className="flex justify-center border-t border-olive/8 py-2 sm:hidden">
          <ModeToggle compact />
        </div>

        {open && (
          <div className="fixed inset-x-0 top-full bottom-0 h-[100dvh] overflow-y-auto bg-cream px-4 pt-4 pb-40 xl:hidden">
            <ul className="mx-auto flex max-w-md flex-col gap-1">
              {items.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block rounded-2xl px-5 py-3.5 font-display text-2xl ${
                        active ? "bg-grape-soft text-grape" : "text-olive hover:bg-sand"
                      }`}
                    >
                      {item.label[lang]}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mx-auto mt-6 flex max-w-md flex-col gap-3">
              <ButtonLink href="/qebul" className="w-full">
                {ui.cta[lang]}
              </ButtonLink>
              <a href={`tel:${site.phone}`} className="text-center font-bold text-olive">
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
