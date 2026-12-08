"use client";

import Image from "next/image";
import Link from "next/link";
import { ui } from "@/lib/i18n";
import type { Service, SiteInfo, Specialist, Testimonial } from "@/lib/types";
import { usePrefs } from "./prefs";
import { ButtonLink, SectionTitle, Stars, toneClasses } from "./ui";

export function HomeSections({
  services,
  specialists,
  testimonials,
  site,
}: {
  services: Service[];
  specialists: Specialist[];
  testimonials: Testimonial[];
  site: SiteInfo;
}) {
  const { mode } = usePrefs();
  return mode === "kid" ? (
    <KidHome services={services} testimonials={testimonials} />
  ) : (
    <ParentHome services={services} specialists={specialists} testimonials={testimonials} site={site} />
  );
}

/* ---------------- Uşaq gözü ---------------- */

function KidHome({ services, testimonials }: { services: Service[]; testimonials: Testimonial[] }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  return (
    <>
      <section className="paper py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionTitle
            center
            eyebrow={az ? "Kəşf xəritəsi" : "Карта открытий"}
            title={<>{az ? "Hansı diyara " : "В какую страну "}<span className="crayon-underline">{az ? "səyahət" : "отправимся"}</span>{az ? " edək?" : "?"}</>}
            text={az ? "Hər diyarda yeni oyun və yeni dost səni gözləyir." : "В каждой стране тебя ждут новая игра и новый друг."}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => {
              const tone = toneClasses[s.tone];
              return (
                <Link
                  key={s.slug}
                  href={`/mutexessisler#${s.specialistSlugs[0]}`}
                  className={`group relative flex flex-col items-center rounded-[2rem] bg-paper p-7 text-center shadow-soft ring-1 ring-olive/5 transition hover:-translate-y-1.5 hover:shadow-lift ${i % 2 ? "lg:translate-y-6" : ""}`}
                >
                  <span className={`grid h-24 w-24 place-items-center rounded-full ${tone.soft} text-5xl transition group-hover:scale-110 group-hover:rotate-6`}>
                    {s.emoji}
                  </span>
                  <h3 className="mt-5 text-2xl">{s.kid.place[lang]}</h3>
                  <p className="mt-1 font-bold text-terra">{s.kid.tagline[lang]}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-olive/75">
                    {s.kid.activities.slice(0, 2).map((a) => (
                      <li key={a.emoji}>{a.emoji} {a.text[lang]}</li>
                    ))}
                  </ul>
                  <span className={`mt-5 rounded-full px-4 py-1.5 text-sm font-bold ${tone.soft} ${tone.text}`}>
                    {az ? "Gəl gedək →" : "Пошли →"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[2.5rem] bg-grape px-6 py-14 text-center text-white sm:px-12">
          <span aria-hidden className="absolute top-6 left-6 hidden animate-float text-6xl sm:block">🐸</span>
          <span aria-hidden className="absolute right-6 bottom-6 hidden animate-float text-6xl [animation-delay:1.5s] sm:block">🦉</span>
          <p className="text-sm font-bold tracking-wide text-sun uppercase">{az ? "Kəşf oyunları" : "Игры-открытия"}</p>
          <h2 className="mt-2 text-4xl !text-white sm:text-5xl">{az ? "Oyna və möhür topla!" : "Играй и собирай печати!"}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85">
            {az
              ? "«Kim belə deyir?» və «Bu üz nə hiss edir?» oyunlarında hər düzgün cavab bir möhürdür. 5 möhür = Balaca Kəşfiyyatçı nişanı!"
              : "В играх «Кто так говорит?» и «Что чувствует это лицо?» каждый правильный ответ — печать. 5 печатей = значок Маленького исследователя!"}
          </p>
          <ButtonLink href="/kesf-oyunlari" variant="light" className="mt-8 !px-8 !py-4">
            {az ? "Oyuna başla 🎮" : "Начать игру 🎮"}
          </ButtonLink>
        </div>
      </section>

      <Testimonials testimonials={testimonials} services={services} />
    </>
  );
}

/* ---------------- Valideyn gözü ---------------- */

function ParentHome({
  services,
  specialists,
  testimonials,
  site,
}: {
  services: Service[];
  specialists: Specialist[];
  testimonials: Testimonial[];
  site: SiteInfo;
}) {
  const { lang } = usePrefs();
  const az = lang === "az";
  const steps = [
    { n: "1", t: { az: "Pulsuz ilk görüş", ru: "Бесплатная первая встреча" }, d: { az: "45 dəqiqə: uşağı oyunda tanıyırıq, sizi dinləyirik.", ru: "45 минут: знакомимся с ребёнком в игре и слушаем вас." } },
    { n: "2", t: { az: "Yazılı fərdi plan", ru: "Письменный план" }, d: { az: "Məqsədlər, seans sayı və qiymət əvvəlcədən aydın olur.", ru: "Цели, количество занятий и цена известны заранее." } },
    { n: "3", t: { az: "Oyun dilində seanslar", ru: "Занятия через игру" }, d: { az: "Uşaq «dərs» hiss etmir; siz kamera ilə izləyə bilərsiniz.", ru: "Ребёнок не чувствует «урока»; вы можете наблюдать по камере." } },
    { n: "4", t: { az: "Aylıq hesabat", ru: "Ежемесячный отчёт" }, d: { az: "Nə dəyişdi, növbəti ay nə edəcəyik: yazılı və aydın.", ru: "Что изменилось и что дальше — письменно и понятно." } },
  ];
  return (
    <>
      <section className="border-b border-olive/8 bg-paper">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
          {site.stats.map((s) => (
            <div key={s.value} className="text-center">
              <p className="font-display text-4xl text-grape sm:text-5xl">{s.value}</p>
              <p className="mt-1 text-sm text-olive/70">{s.label[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              eyebrow={ui.nav.services[lang]}
              title={az ? "Nə ilə kömək edirik" : "С чем мы помогаем"}
              text={az ? "Qiymətlər əvvəlcədən açıqdır. İlk görüş pulsuzdur." : "Цены открыты заранее. Первая встреча бесплатна."}
            />
            <ButtonLink href="/xidmetler" variant="ghost">{ui.allServices[lang]} →</ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((s) => {
              const sp = specialists.find((p) => p.slug === s.specialistSlugs[0]);
              const tone = toneClasses[s.tone];
              return (
                <Link key={s.slug} href={`/xidmetler/${s.slug}`} className="group flex gap-5 rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-olive/5 transition hover:shadow-lift">
                  <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${tone.soft} text-2xl`}>{s.emoji}</span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-2xl">{s.parent.name[lang]}</h3>
                      <p className="font-bold whitespace-nowrap text-olive">
                        {s.price} ₼ <span className="text-sm font-normal text-olive/60">/ {s.priceUnit[lang]}</span>
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-olive/75">{s.parent.short[lang]}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-sand px-3 py-1 font-bold">{s.ages} {ui.ages[lang]}</span>
                      {sp && <span className="rounded-full bg-sand px-3 py-1">{sp.name}</span>}
                      <span className="ml-auto font-bold text-terra group-hover:underline">{ui.more[lang]} →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="paper py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionTitle center eyebrow={az ? "Necə işləyirik" : "Как мы работаем"} title={az ? "Hər addım sizə aydındır" : "Каждый шаг вам понятен"} />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="relative rounded-3xl bg-paper p-6 shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-grape font-display text-xl text-white">{s.n}</span>
                <h3 className="mt-4 text-xl">{s.t[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-olive/75">{s.d[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow={ui.nav.specialists[lang]} title={az ? "Övladınızla kim işləyəcək" : "Кто будет работать с ребёнком"} />
            <ButtonLink href="/mutexessisler" variant="ghost">{ui.allSpecialists[lang]} →</ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {specialists.map((p) => (
              <Link key={p.slug} href={`/mutexessisler/${p.slug}`} className="group overflow-hidden rounded-3xl bg-paper shadow-soft ring-1 ring-olive/5">
                <div className="relative aspect-[4/4.4] overflow-hidden">
                  <Image src={p.photo} alt={p.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">{p.years} {ui.years[lang]}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl">{p.name}</h3>
                  <p className="text-sm text-olive/70">{p.role[lang]}</p>
                  <p className="mt-3 flex flex-wrap gap-1.5">
                    {p.certificates.slice(0, 2).map((c) => (
                      <span key={c} className="rounded-full bg-grape-soft px-2.5 py-0.5 text-[0.7rem] font-bold text-grape">{c}</span>
                    ))}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6">
        <div className="mx-auto grid max-w-[1240px] items-center gap-8 overflow-hidden rounded-[2.5rem] bg-sun-soft p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-sm font-bold tracking-wide text-terra uppercase">{az ? "2 dəqiqəlik test" : "Тест на 2 минуты"}</p>
            <h2 className="mt-2 text-4xl">{az ? "Övladınız yaşına uyğun inkişaf edirmi?" : "Развивается ли ребёнок по возрасту?"}</h2>
            <p className="mt-4 max-w-xl text-olive/80">
              {az
                ? "Yaşı seçin, 8 suala «hə» və ya «yox» deyin. Hansı sahəyə diqqət lazım olduğunu dərhal görəcəksiniz. Bu diaqnoz deyil, istiqamətdir."
                : "Выберите возраст и ответьте «да» или «нет» на 8 вопросов. Сразу увидите, какой области нужно внимание. Это не диагноз, а ориентир."}
            </p>
            <ButtonLink href="/kesf-oyunlari" variant="grape" className="mt-7 !px-7 !py-3.5">
              {az ? "Testə başla" : "Начать тест"} →
            </ButtonLink>
          </div>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {services.map((s) => (
              <li key={s.slug} className="rounded-2xl bg-paper p-4 shadow-soft">
                <span className="text-2xl">{s.emoji}</span>
                <p className="mt-1 font-bold">{s.parent.name[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Testimonials testimonials={testimonials} services={services} />
    </>
  );
}

/* ---------------- Ortaq: rəylər + son çağırış ---------------- */

function Testimonials({ testimonials, services }: { testimonials: Testimonial[]; services: Service[] }) {
  const { lang, mode } = usePrefs();
  const az = lang === "az";
  return (
    <>
      <section className="py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionTitle
            center
            eyebrow={az ? "Valideynlər danışır" : "Говорят родители"}
            title={az ? "1200-dən çox ailə bizə güvənib" : "Нам доверились более 1200 семей"}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => {
              const s = services.find((x) => x.slug === t.serviceSlug);
              return (
                <figure key={t.name} className="flex flex-col rounded-3xl bg-paper p-7 shadow-soft ring-1 ring-olive/5">
                  <Stars n={t.rating} />
                  <blockquote className="mt-4 flex-1 leading-relaxed text-olive/85">“{t.text[lang]}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-olive/8 pt-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-grape-soft font-display text-grape">{t.name[0]}</span>
                    <span className="text-sm">
                      <span className="block font-bold">{t.name}</span>
                      <span className="text-olive/60">
                        {az ? `${t.childAge} yaşlı uşağın valideyni` : `родитель ребёнка ${t.childAge} лет`}
                        {s ? ` · ${mode === "kid" ? s.kid.place[lang] : s.parent.name[lang]}` : ""}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function CtaBand() {
  const { lang, mode } = usePrefs();
  const az = lang === "az";
  const kid = mode === "kid";
  return (
    <section className="px-4 sm:px-6">
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-6 overflow-hidden rounded-[2.5rem] bg-terra px-6 py-12 text-center text-white sm:px-12 lg:flex-row lg:text-left">
        <span aria-hidden className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full border-[18px] border-sun/60" />
        <div className="flex-1">
          <h2 className="text-3xl !text-white sm:text-4xl">
            {kid ? (az ? "Kəşfə hazırsan?" : "Готов к открытиям?") : az ? "İlk görüş pulsuzdur" : "Первая встреча бесплатна"}
          </h2>
          <p className="mt-2 text-white/85">
            {kid
              ? az ? "Valideyninə de: «Duyum-a gedək!»" : "Скажи родителям: «Пойдём в Duyum!»"
              : az ? "45 dəqiqədə övladınızı tanıyır və sizə aydın plan veririk. Heç bir öhdəlik yoxdur." : "За 45 минут знакомимся с ребёнком и даём вам понятный план. Без обязательств."}
          </p>
        </div>
        <ButtonLink href="/qebul" variant="light" className="!px-8 !py-4 text-base">
          {ui.cta[lang]} →
        </ButtonLink>
      </div>
    </section>
  );
}
