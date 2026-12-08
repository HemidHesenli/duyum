"use client";

import Link from "next/link";
import { ui } from "@/lib/i18n";
import type { SiteInfo } from "@/lib/types";
import { useNavItems } from "./header";
import { usePrefs } from "./prefs";
import { Logo, PhoneIcon, WhatsappIcon } from "./ui";

export function Footer({ site }: { site: SiteInfo }) {
  const { lang } = usePrefs();
  const navItems = useNavItems();
  return (
    <footer className="relative mt-24 bg-olive text-cream">
      {/* dalğalı üst kənar */}
      <svg aria-hidden viewBox="0 0 1440 48" preserveAspectRatio="none" className="absolute -top-[47px] left-0 h-12 w-full text-olive">
        <path d="M0 48 C 240 0, 480 0, 720 24 S 1200 48, 1440 8 L1440 48 Z" fill="currentColor" />
      </svg>
      <div className="mx-auto grid max-w-[1360px] gap-10 px-4 pt-14 pb-10 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/75">{ui.footerAbout[lang]}</p>
          <div className="mt-5 flex gap-2">
            <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 hover:bg-sun hover:text-ink">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 hover:bg-sun hover:text-ink">
              <WhatsappIcon />
            </a>
            <a href={`tel:${site.phone}`} aria-label="Telefon" className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 hover:bg-sun hover:text-ink">
              <PhoneIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg text-sun">{ui.pages[lang]}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {navItems.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-cream/80 hover:text-sun">{n.label[lang]}</Link>
              </li>
            ))}
            <li>
              <Link href="/qebul" className="font-bold text-cream hover:text-sun">{ui.cta[lang]} →</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-sun">{ui.address[lang]}</h3>
          <p className="mt-3 text-sm text-cream/80">{site.address[lang]}</p>
          <p className="mt-2 text-sm"><a href={`tel:${site.phone}`} className="hover:text-sun">{site.phoneDisplay}</a></p>
          <p className="mt-1 text-sm"><a href={`mailto:${site.email}`} className="hover:text-sun">{site.email}</a></p>
        </div>

        <div>
          <h3 className="font-display text-lg text-sun">{ui.workHours[lang]}</h3>
          <p className="mt-3 text-sm text-cream/80">{site.hours[lang]}</p>
          <p className="mt-4 inline-flex items-start gap-2 rounded-2xl bg-cream/8 p-3 text-xs leading-relaxed text-cream/80">
            <span aria-hidden>🛡️</span>
            {site.license[lang]}
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-[1360px] px-4 py-5 text-xs text-cream/60 sm:px-6">
          © 2026 Duyum. {ui.rights[lang]}
        </p>
      </div>
    </footer>
  );
}

/** Üzən düymələr: solda zəng, sağda WhatsApp */
export function FloatingButtons({ site }: { site: SiteInfo }) {
  const { lang } = usePrefs();
  return (
    <>
      <a
        href={`tel:${site.phone}`}
        className="fixed bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-paper px-3 py-3 text-sm font-bold text-olive shadow-lift ring-1 ring-olive/10 transition hover:-translate-y-0.5 sm:left-6 sm:px-4"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-sun text-ink">
          <PhoneIcon className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">{ui.callSpecialist[lang]}</span>
      </a>
      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label={ui.writeWhatsapp[lang]}
        className="fixed right-4 bottom-20 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:-translate-y-0.5 sm:right-6"
      >
        <WhatsappIcon className="h-7 w-7" />
      </a>
    </>
  );
}
