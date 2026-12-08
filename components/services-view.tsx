"use client";

import Image from "next/image";
import Link from "next/link";
import { ui } from "@/lib/i18n";
import type { Service, Specialist } from "@/lib/types";
import { CtaBand } from "./home";
import { PageHead } from "./page-head";
import { usePrefs } from "./prefs";
import { ButtonLink, toneClasses } from "./ui";

export function ServicesView({ services, specialists }: { services: Service[]; specialists: Specialist[] }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  return (
    <>
      <PageHead
        kid={{
          emoji: "🗺️",
          title: { az: "Kəşf diyarları", ru: "Страны открытий" },
          text: { az: "Dörd diyar, dörd macəra. Hansından başlayaq?", ru: "Четыре страны, четыре приключения. С какой начнём?" },
        }}
        parent={{
          title: { az: "Xidmətlər və qiymətlər", ru: "Услуги и цены" },
          text: {
            az: "Hər xidmət ilk pulsuz görüş və yazılı fərdi planla başlayır. Qiymətlər sabitdir, gizli ödəniş yoxdur.",
            ru: "Каждая услуга начинается с бесплатной встречи и письменного плана. Цены фиксированы, скрытых платежей нет.",
          },
        }}
      />

      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-paper shadow-soft ring-1 ring-olive/5">
            <div className="hidden grid-cols-[2fr_1fr_1fr_1.2fr_auto] gap-4 border-b border-olive/10 bg-sand px-6 py-3 text-xs font-bold tracking-wide text-olive/60 uppercase md:grid">
              <span>{az ? "Xidmət" : "Услуга"}</span>
              <span>{az ? "Yaş" : "Возраст"}</span>
              <span>{az ? "Qiymət" : "Цена"}</span>
              <span>{ui.specialist[lang]}</span>
              <span />
            </div>
            {services.map((s) => {
              const sp = specialists.find((p) => p.slug === s.specialistSlugs[0]);
              return (
                <div key={s.slug} className="grid gap-3 border-b border-olive/8 px-6 py-6 last:border-0 md:grid-cols-[2fr_1fr_1fr_1.2fr_auto] md:items-center md:gap-4">
                  <div className="flex gap-4">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl ${toneClasses[s.tone].soft}`}>{s.emoji}</span>
                    <div>
                      <h2 className="text-xl">{s.parent.name[lang]}</h2>
                      <p className="mt-1 text-sm leading-relaxed text-olive/70">{s.parent.short[lang]}</p>
                    </div>
                  </div>
                  <p className="text-sm"><span className="md:hidden">{az ? "Yaş: " : "Возраст: "}</span><b>{s.ages}</b> {ui.ages[lang]}</p>
                  <p className="text-sm"><b className="text-lg">{s.price} ₼</b> / {s.priceUnit[lang]}</p>
                  <p className="text-sm">{sp?.name}<br /><span className="text-olive/60">{s.parent.duration[lang]}</span></p>
                  <ButtonLink href={`/xidmetler/${s.slug}`} variant="ghost" className="!px-4 !py-2 text-sm">{ui.more[lang]}</ButtonLink>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-sm text-olive/60">
            {az
              ? "* Qardaş və bacılar üçün 10% endirim. Ödəniş nağd, kartla və ya köçürmə ilə."
              : "* Скидка 10% для братьев и сестёр. Оплата наличными, картой или переводом."}
          </p>
      </section>
      <CtaBand />
    </>
  );
}

export function ServiceDetailView({ service: s, specialists }: { service: Service; specialists: Specialist[] }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  const team = specialists.filter((p) => s.specialistSlugs.includes(p.slug));
  const bookHref = `/qebul?xidmet=${s.slug}`;

  return (
    <>
      <PageHead
        crumbs={[{ href: "/xidmetler", label: ui.nav.services }]}
        kid={{ emoji: s.emoji, title: s.kid.place, text: s.kid.story }}
        parent={{ title: s.parent.name, text: s.parent.short }}
      />

        <section className="mx-auto grid max-w-[1240px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-3xl">{az ? "Necə keçir" : "Как проходит"}</h2>
            <p className="mt-3 leading-relaxed text-olive/85">{s.parent.how[lang]}</p>
            <ol className="mt-8 space-y-4">
              {s.parent.steps.map((st, i) => (
                <li key={i} className="flex gap-4 rounded-3xl bg-paper p-5 shadow-soft">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-grape font-display text-white">{i + 1}</span>
                  <span className="self-center">{st[lang]}</span>
                </li>
              ))}
            </ol>

            <h2 className="mt-12 text-3xl">{az ? "Gözlənilən nəticələr" : "Ожидаемые результаты"}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {s.parent.results.map((r, i) => (
                <li key={i} className="rounded-3xl bg-grape-soft p-5 text-sm font-bold text-grape">✓ {r[lang]}</li>
              ))}
            </ul>

            <h2 className="mt-12 text-3xl">{az ? "Tez-tez verilən suallar" : "Частые вопросы"}</h2>
            <div className="mt-5 space-y-3">
              {s.parent.faq.map((f, i) => (
                <details key={i} className="group rounded-3xl bg-paper p-5 shadow-soft" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                    {f.q[lang]}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-olive/80">{f.a[lang]}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-paper p-6 shadow-lift ring-1 ring-olive/5">
              <p className="text-sm text-olive/60">{az ? "Qiymət" : "Цена"}</p>
              <p className="font-display text-5xl text-grape">{s.price} ₼ <span className="text-lg text-olive/60">/ {s.priceUnit[lang]}</span></p>
              <dl className="mt-5 space-y-3 border-t border-olive/8 pt-5 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-olive/60">{az ? "Yaş" : "Возраст"}</dt><dd className="font-bold">{s.ages} {ui.ages[lang]}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-olive/60">{az ? "Müddət" : "Длительность"}</dt><dd className="font-bold">{s.parent.duration[lang]}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-olive/60">{az ? "Metodlar" : "Методы"}</dt><dd className="text-right font-bold">{s.parent.methods.join(", ")}</dd></div>
              </dl>
              <ButtonLink href={bookHref} className="mt-6 w-full">{ui.freeVisit[lang]}</ButtonLink>
              <p className="mt-3 text-center text-xs text-olive/60">{az ? "İlk görüş 45 dəq, ödənişsiz" : "Первая встреча 45 мин, бесплатно"}</p>
            </div>
            {team.map((p) => (
              <Link key={p.slug} href={`/mutexessisler/${p.slug}`} className="flex items-center gap-4 rounded-3xl bg-paper p-4 shadow-soft">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
                  <Image src={p.photo} alt={p.name} fill sizes="64px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-bold">{p.name}</span>
                  <span className="text-sm text-olive/60">{p.role[lang]} · {p.years} {ui.years[lang]}</span>
                </span>
              </Link>
            ))}
          </aside>
        </section>
      <CtaBand />
    </>
  );
}
