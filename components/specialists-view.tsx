"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ui } from "@/lib/i18n";
import type { Service, Specialist } from "@/lib/types";
import { CtaBand } from "./home";
import { PageHead } from "./page-head";
import { usePrefs } from "./prefs";
import { ButtonLink, toneClasses } from "./ui";

function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

export function SpecialistsView({ specialists, services }: { specialists: Specialist[]; services: Service[] }) {
  const { mode, lang } = usePrefs();
  // Ana səhifədəki xəritə kartından gələndə (#aynur) həmin mütəxəssis vurğulanır
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash.slice(1), () => "");
  const kid = mode === "kid";
  return (
    <>
      <PageHead
        kid={{
          emoji: "🤗",
          title: { az: "Böyük dostlarımız", ru: "Наши большие друзья" },
          text: { az: "Onlar oynamağı, dinləməyi və gülməyi çox sevir.", ru: "Они очень любят играть, слушать и смеяться." },
        }}
        parent={{
          title: { az: "Mütəxəssislər", ru: "Специалисты" },
          text: {
            az: "Hər mütəxəssisin diplomu, beynəlxalq sertifikatı və ən azı 7 il təcrübəsi var. Komanda ayda iki dəfə supervizordan keçir.",
            ru: "У каждого специалиста есть диплом, международный сертификат и минимум 7 лет опыта. Команда дважды в месяц проходит супервизию.",
          },
        }}
      />
      <section className="mx-auto grid max-w-[1240px] gap-8 px-4 py-16 sm:px-6 md:grid-cols-2">
        {specialists.map((p) => {
          const svc = services.filter((s) => p.serviceSlugs.includes(s.slug));
          return (
            <Link
              key={p.slug}
              id={p.slug}
              href={`/mutexessisler/${p.slug}`}
              className={`group grid scroll-mt-40 overflow-hidden rounded-[2rem] bg-paper shadow-soft ring-1 ring-olive/5 transition hover:shadow-lift sm:grid-cols-[0.9fr_1.1fr] ${hash === p.slug ? "animate-pop ring-4 ring-sun" : ""}`}
            >
              <div className="relative aspect-square sm:aspect-auto">
                <Image src={p.photo} alt={p.name} fill sizes="(min-width:768px) 25vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col p-6">
                <h2 className="text-2xl">{p.name}</h2>
                <p className="text-sm text-olive/70">{p.role[lang]}</p>
                {!kid && (
                  <>
                    <p className="mt-4 text-sm leading-relaxed text-olive/80">{p.bio[lang]}</p>
                    <p className="mt-4 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold">{p.years} {ui.years[lang]}</span>
                      {p.certificates.map((c) => (
                        <span key={c} className="rounded-full bg-grape-soft px-3 py-1 text-xs font-bold text-grape">{c}</span>
                      ))}
                    </p>
                  </>
                )}
                <p className="mt-auto flex flex-wrap gap-2 pt-5 text-sm">
                  {svc.map((s) => (
                    <span key={s.slug} className={`rounded-full px-3 py-1 ${toneClasses[s.tone].soft}`}>
                      {s.emoji} {kid ? s.kid.place[lang] : s.parent.name[lang]}
                    </span>
                  ))}
                </p>
              </div>
            </Link>
          );
        })}
      </section>
      <CtaBand />
    </>
  );
}

export function SpecialistProfileView({ p, services }: { p: Specialist; services: Service[] }) {
  const { mode, lang } = usePrefs();
  const az = lang === "az";
  const kid = mode === "kid";
  const svc = services.filter((s) => p.serviceSlugs.includes(s.slug));
  return (
    <>
      <section className={kid ? "bg-sun-soft" : "bg-grape-soft"}>
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className={`relative mx-auto aspect-square w-full max-w-sm overflow-hidden shadow-lift ${kid ? "rounded-full border-[10px] border-paper" : "rounded-[2rem]"}`}>
            <Image src={p.photo} alt={p.name} fill priority sizes="(min-width:1024px) 400px, 80vw" className="object-cover" />
          </div>
          <div>
            <nav className="mb-4 text-sm text-olive/60">
              <Link href="/mutexessisler" className="hover:text-olive">← {ui.nav.specialists[lang]}</Link>
            </nav>
            <h1 className="text-4xl sm:text-5xl">{p.name}</h1>
            <p className="mt-2 text-lg font-bold text-terra">{p.role[lang]}</p>
            {!kid && (
              <>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-olive/85">{p.bio[lang]}</p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  <span className="rounded-2xl bg-paper px-4 py-3 shadow-soft"><b className="block font-display text-2xl text-grape">{p.years}</b>{ui.years[lang]}</span>
                  <span className="rounded-2xl bg-paper px-4 py-3 shadow-soft"><b className="block">{az ? "Qəbul günləri" : "Дни приёма"}</b>{p.days[lang]}</span>
                  <span className="rounded-2xl bg-paper px-4 py-3 shadow-soft"><b className="block">{az ? "Dillər" : "Языки"}</b>{p.languages[lang]}</span>
                </div>
              </>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/qebul?mutexessis=${p.slug}&xidmet=${p.serviceSlugs[0]}`}>
                {az ? `${p.name.replace("Dr. ", "").split(" ")[0]} ilə görüş` : `Запись к ${p.name.replace("Dr. ", "").split(" ")[0]}`}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {!kid && (
        <section className="mx-auto grid max-w-[1240px] gap-6 px-4 py-16 sm:px-6 md:grid-cols-3">
          <div className="rounded-3xl bg-paper p-6 shadow-soft md:col-span-2">
            <h2 className="text-2xl">{az ? "Yanaşması" : "Подход"}</h2>
            <blockquote className="mt-3 border-l-4 border-sun pl-4 text-lg leading-relaxed text-olive/85 italic">“{p.approach[lang]}”</blockquote>
          </div>
          <div className="rounded-3xl bg-paper p-6 shadow-soft">
            <h2 className="text-2xl">{az ? "Təhsil" : "Образование"}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {p.education.map((e, i) => <li key={i}>🎓 {e[lang]}</li>)}
            </ul>
            <h3 className="mt-5 text-lg">{az ? "Sertifikatlar" : "Сертификаты"}</h3>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {p.certificates.map((c) => <li key={c} className="rounded-full bg-grape-soft px-3 py-1 text-xs font-bold text-grape">{c}</li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-[1240px] px-4 pt-4 pb-16 sm:px-6">
        <h2 className="text-3xl">{kid ? (az ? "Harada görüşəcəyik?" : "Где мы встретимся?") : az ? "Xidmətləri" : "Услуги"}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {svc.map((s) => {
            const body = (
              <>
                <span className="text-4xl">{s.emoji}</span>
                <span>
                  <span className="block font-display text-2xl text-grape">{kid ? s.kid.place[lang] : s.parent.name[lang]}</span>
                  <span className="text-sm text-olive/75">{kid ? s.kid.tagline[lang] : `${s.price} ₼ / ${s.priceUnit[lang]}`}</span>
                </span>
              </>
            );
            const cls = `flex items-center gap-4 rounded-3xl p-6 ${toneClasses[s.tone].soft}`;
            return kid ? (
              <div key={s.slug} className={cls}>{body}</div>
            ) : (
              <Link key={s.slug} href={`/xidmetler/${s.slug}`} className={`${cls} transition hover:shadow-soft`}>{body}</Link>
            );
          })}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
