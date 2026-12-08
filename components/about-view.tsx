"use client";

import Image from "next/image";
import { useState } from "react";
import type { Room, SiteInfo } from "@/lib/types";
import { CtaBand } from "./home";
import { PageHead } from "./page-head";
import { usePrefs } from "./prefs";

export function AboutView({ rooms, site }: { rooms: Room[]; site: SiteInfo }) {
  const { mode, lang } = usePrefs();
  const az = lang === "az";
  const kid = mode === "kid";

  const values = kid
    ? [
        { icon: "🎈", t: { az: "Burada hər şey oyundur", ru: "Здесь всё — игра" }, d: { az: "Dərs yoxdur, macəra var.", ru: "Нет уроков, есть приключения." } },
        { icon: "🤗", t: { az: "Səhv etmək olar", ru: "Ошибаться можно" }, d: { az: "Heç kim acıqlanmır, birlikdə yenidən sınayırıq.", ru: "Никто не сердится, пробуем снова вместе." } },
        { icon: "🌟", t: { az: "Hər kəs xüsusidir", ru: "Каждый особенный" }, d: { az: "Sənin öz yolun, öz sürətin var.", ru: "У тебя свой путь и свой темп." } },
      ]
    : [
        { icon: "🛡️", t: { az: "Təhlükəsizlik", ru: "Безопасность" }, d: { az: "Sertifikatlı avadanlıq, gündəlik dezinfeksiya, uşaq heç vaxt tək qalmır. Bütün işçilər məhkumluq arayışından keçib.", ru: "Сертифицированное оборудование, ежедневная дезинфекция, ребёнок никогда не один. Все сотрудники прошли проверку на судимость." } },
        { icon: "📄", t: { az: "Şəffaflıq", ru: "Прозрачность" }, d: { az: "Yazılı plan, sabit qiymət, aylıq hesabat. Seansı kamera ilə izləyə bilərsiniz.", ru: "Письменный план, фиксированная цена, ежемесячный отчёт. Занятие можно смотреть по камере." } },
        { icon: "🔬", t: { az: "Sübuta əsaslanan metodlar", ru: "Доказательные методы" }, d: { az: "ABA, PROMPT, Hanen, sensor inteqrasiya. Komanda ayda iki dəfə supervizordan keçir.", ru: "ABA, PROMPT, Hanen, сенсорная интеграция. Команда дважды в месяц проходит супервизию." } },
      ];

  return (
    <>
      <PageHead
        kid={{
          emoji: "🏡",
          title: { az: "Duyum-un evi", ru: "Дом Duyum" },
          text: { az: "Gəl, otaqlarımızı birlikdə gəzək! Hər otaqda bir sürpriz var.", ru: "Давай вместе обойдём наши комнаты! В каждой есть сюрприз." },
        }}
        parent={{
          title: { az: "Haqqımızda", ru: "О нас" },
          text: {
            az: "Duyum 2018-ci ildə Dr. Leyla Məmmədova tərəfindən «uşaq özünü təhlükəsiz hiss edəndə açılır» fikri ilə quruldu. Bu gün 12 mütəxəssis 1200-dən çox ailəyə kömək edib.",
            ru: "Duyum основан в 2018 году Dr. Лейлой Мамедовой с идеей «ребёнок раскрывается, когда чувствует себя в безопасности». Сегодня 12 специалистов помогли более чем 1200 семьям.",
          },
        }}
      />

      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.t.az} className="rounded-3xl bg-paper p-7 shadow-soft">
              <span className="text-4xl">{v.icon}</span>
              <h2 className="mt-3 text-2xl">{v.t[lang]}</h2>
              <p className="mt-2 leading-relaxed text-olive/80">{v.d[lang]}</p>
            </div>
          ))}
        </div>

        {!kid && (
          <div className="mt-8 grid grid-cols-2 gap-4 rounded-3xl bg-grape p-8 text-white lg:grid-cols-4">
            {site.stats.map((s) => (
              <div key={s.value} className="text-center">
                <p className="font-display text-5xl text-sun">{s.value}</p>
                <p className="text-sm text-white/80">{s.label[lang]}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <Tour rooms={rooms} />

      {!kid && (
        <section className="mx-auto max-w-[1240px] px-4 pb-16 sm:px-6">
          <div className="flex flex-col items-start gap-4 rounded-3xl border-2 border-dashed border-moss/40 p-6 sm:flex-row sm:items-center">
            <span className="text-4xl">🛡️</span>
            <div>
              <p className="font-bold">{site.license[lang]}</p>
              <p className="text-sm text-olive/70">
                {az ? "Lisenziyanın surətini ilk görüşdə göstəririk." : "Копию лицензии покажем на первой встрече."}
              </p>
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}

function Tour({ rooms }: { rooms: Room[] }) {
  const { mode, lang } = usePrefs();
  const az = lang === "az";
  const kid = mode === "kid";
  const [i, setI] = useState(0);
  const room = rooms[i];
  const c = kid ? room.kid : room.parent;

  return (
    <section className="paper py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-wide text-terra uppercase">{az ? "Virtual tur" : "Виртуальный тур"}</p>
            <h2 className="mt-1 text-4xl">{kid ? (az ? "Otaqları gəzək" : "Обойдём комнаты") : az ? "Mərkəzi gəzin" : "Прогулка по центру"}</h2>
          </div>
          <div className="flex gap-2" role="tablist">
            {rooms.map((r, k) => (
              <button
                key={r.slug}
                type="button"
                role="tab"
                aria-selected={k === i}
                onClick={() => setI(k)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${k === i ? "bg-grape text-white shadow-soft" : "bg-paper text-olive hover:bg-sand"}`}
              >
                {r.emoji} <span className="hidden sm:inline">{(kid ? r.kid.name : r.parent.name)[lang]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid overflow-hidden rounded-[2.5rem] bg-paper shadow-lift lg:grid-cols-[1.6fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image key={room.slug} src={room.image} alt={c.name[lang]} fill sizes="(min-width:1024px) 60vw, 100vw" className="animate-fade-up object-cover" />
            <button type="button" aria-label="←" onClick={() => setI((i - 1 + rooms.length) % rooms.length)} className="absolute top-1/2 left-4 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl shadow-soft">←</button>
            <button type="button" aria-label="→" onClick={() => setI((i + 1) % rooms.length)} className="absolute top-1/2 right-4 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl shadow-soft">→</button>
            <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">{i + 1} / {rooms.length}</span>
          </div>
          <div key={room.slug + mode} className="flex animate-fade-up flex-col p-8">
            <span className="text-5xl">{room.emoji}</span>
            <h3 className="mt-4 text-3xl">{c.name[lang]}</h3>
            <p className="mt-3 leading-relaxed text-olive/80">{c.text[lang]}</p>
            {!kid && (
              <>
                <ul className="mt-5 space-y-2 text-sm">
                  {room.parent.features.map((f) => <li key={f.az} className="flex gap-2"><span className="text-moss">✓</span>{f[lang]}</li>)}
                </ul>
                <p className="mt-auto pt-6 text-sm text-olive/60">{room.area} m²</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
