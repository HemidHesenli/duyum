"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/lib/i18n";
import { useStamps } from "@/lib/stamps";
import { usePrefs } from "./prefs";
import { ButtonLink } from "./ui";

/** Fotoda gizlənən dostlar (mövqe: hero-nun faizi ilə) */
const friends = [
  { id: "kirpi", emoji: "🦔", x: 10, y: 46, name: { az: "Kirpi", ru: "Ёжик" } },
  { id: "dovsan", emoji: "🐰", x: 88, y: 30, name: { az: "Dovşan", ru: "Зайчик" } },
  { id: "ugurbocek", emoji: "🐞", x: 73, y: 63, name: { az: "Uğurböcəyi", ru: "Божья коровка" } },
];

const LENS = 84; // lensin radiusu (px)
const ZOOM = 1.6;

const copy = {
  kid: {
    title: { az: ["Bu gün nə ", "kəşf", " edəcəyik?"], ru: ["Что мы сегодня ", "откроем", "?"] },
    text: {
      az: "Səslərlə oynayırıq, hisslərimizi tanıyırıq, dağa dırmaşırıq. Böyüdücünü fotonun üstündə gəzdir: burada 3 dost gizlənib!",
      ru: "Играем со звуками, узнаём свои чувства, лезем на гору. Води лупой по фото: здесь спрятались 3 друга!",
    },
    primary: { az: "Kəşfə başla", ru: "Начать открытие" },
    cards: [
      { icon: "🏝️", title: { az: "Nitq adası", ru: "Остров речи" }, text: { az: "Səslərin evini tapırıq", ru: "Ищем домики звуков" } },
      { icon: "🌳", title: { az: "Emosiyalar meşəsi", ru: "Лес эмоций" }, text: { az: "Hisslərlə tanış oluruq", ru: "Знакомимся с чувствами" } },
      { icon: "⛰️", title: { az: "Hərəkət dağı", ru: "Гора движения" }, text: { az: "Zirvəyə dırmaşırıq", ru: "Лезем на вершину" } },
    ],
  },
  parent: {
    title: { az: ["Övladınızın inkişafı ", "etibarlı", " əllərdə"], ru: ["Развитие вашего ребёнка — в ", "надёжных", " руках"] },
    text: {
      az: "Lisenziyalı psixoloq, loqoped və erqoterapevtlər uşaqla oyun dilində işləyir. Siz isə hər ay yazılı hesabatla irəliləyişi görürsünüz.",
      ru: "Лицензированные психологи, логопеды и эрготерапевты говорят с ребёнком на языке игры. А вы каждый месяц видите прогресс в письменном отчёте.",
    },
    primary: { az: "İnkişaf testi (2 dəq)", ru: "Тест развития (2 мин)" },
    cards: [
      { icon: "🛡️", title: { az: "Lisenziya № 0482", ru: "Лицензия № 0482" }, text: { az: "Səhiyyə Nazirliyi, 2018", ru: "Минздрав, 2018" } },
      { icon: "🎓", title: { az: "12 mütəxəssis", ru: "12 специалистов" }, text: { az: "Orta təcrübə 9 il", ru: "Средний опыт 9 лет" } },
      { icon: "📄", title: { az: "Aylıq hesabat", ru: "Ежемесячный отчёт" }, text: { az: "Yazılı, məqsədlərlə", ru: "Письменный, с целями" } },
    ],
  },
};

export function Hero() {
  const { mode, lang } = usePrefs();
  const kid = mode === "kid";
  const c = copy[mode];
  const ref = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const [justFound, setJustFound] = useState<string | null>(null);
  const { add } = useStamps();

  // Hamısı tapılanda kəşf möhürü verilir
  useEffect(() => {
    if (found.length === friends.length) add("gizli-dostlar");
  }, [found, add]);

  function onMove(e: React.PointerEvent) {
    if (!kid || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setLens({ x, y });
    for (const f of friends) {
      if (found.includes(f.id)) continue;
      const fx = (f.x / 100) * r.width;
      const fy = (f.y / 100) * r.height;
      if (Math.hypot(fx - x, fy - y) < LENS * 0.55) {
        setFound((prev) => (prev.includes(f.id) ? prev : [...prev, f.id]));
        setJustFound(f.id);
        window.setTimeout(() => setJustFound((v) => (v === f.id ? null : v)), 1600);
      }
    }
  }

  const photo = kid ? "/img/hero-usaq.jpg" : "/img/hero-valideyn.jpg";
  const allFound = found.length === friends.length;

  const friendLayer = (visible: boolean) =>
    friends.map((f) => {
      const isFound = found.includes(f.id);
      return (
        <span
          key={f.id}
          aria-hidden
          className={`absolute -translate-x-1/2 -translate-y-1/2 text-5xl select-none ${
            visible || isFound ? "" : "opacity-0"
          } ${isFound ? "drop-shadow-[0_0_12px_rgba(246,195,67,0.95)]" : ""} ${justFound === f.id ? "animate-pop" : ""}`}
          style={{ left: `${f.x}%`, top: `${f.y}%` }}
        >
          {f.emoji}
        </span>
      );
    });

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      onPointerDown={onMove}
      onPointerLeave={() => setLens(null)}
      className={`relative isolate flex min-h-[calc(100svh-6.5rem)] flex-col overflow-hidden bg-olive ${kid ? "magnifier-cursor" : ""}`}
    >
      <Image src={photo} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[50%_35%]" />
      {/* oxunaqlıq üçün yumşaq kölgə */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgba(43,42,34,0.62),rgba(43,42,34,0.25)_60%,rgba(43,42,34,0.55))]" />

      {kid && (
        <>
          {/* gizli dostlar: lensdən kənarda görünmür, yalnız pəncə izi ipucu */}
          {friends.map((f) =>
            found.includes(f.id) ? null : (
              <span
                key={f.id}
                aria-hidden
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 animate-wiggle text-lg opacity-70"
                style={{ left: `${f.x + 2.5}%`, top: `${f.y + 5}%` }}
              >
                🐾
              </span>
            ),
          )}
          <div className="pointer-events-none absolute inset-0">{friendLayer(false)}</div>

          {/* Böyüdücü: şəklin və dostların böyüdülmüş surəti, dairə ilə kəsilir */}
          {lens && (
            <>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  clipPath: `circle(${LENS / ZOOM}px at ${lens.x}px ${lens.y}px)`,
                  transform: `scale(${ZOOM})`,
                  transformOrigin: `${lens.x}px ${lens.y}px`,
                }}
              >
                <Image src={photo} alt="" fill sizes="100vw" className="object-cover object-[50%_35%]" />
                {friendLayer(true)}
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute z-10 rounded-full border-[7px] border-sun shadow-[0_0_0_3px_rgba(168,107,67,0.5),0_12px_30px_rgba(0,0,0,0.35)]"
                style={{ left: lens.x - LENS, top: lens.y - LENS, width: LENS * 2, height: LENS * 2 }}
              />
            </>
          )}

          {/* sayğac */}
          <div className="absolute top-4 left-4 z-20 rounded-full bg-white/85 px-4 py-2 text-sm font-bold text-olive shadow-soft backdrop-blur sm:top-6 sm:left-6">
            <span aria-hidden>🔍 </span>
            {allFound
              ? lang === "az"
                ? "Afərin! Kəşf möhürü qazandın ⭐"
                : "Ура! Ты получил печать открытия ⭐"
              : `${lang === "az" ? "Gizli dostlar" : "Тайные друзья"}: ${found.length}/${friends.length}`}
          </div>
          {justFound && (
            <div className="absolute top-16 left-4 z-20 animate-pop rounded-full bg-sun px-4 py-2 text-sm font-bold text-ink shadow-soft sm:top-[4.5rem] sm:left-6">
              {friends.find((f) => f.id === justFound)?.name[lang]} {lang === "az" ? "tapıldı!" : "найден!"}
            </div>
          )}
        </>
      )}

      {/* mərkəz: başlıq və düymələr */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pt-20 pb-10 text-center sm:pt-16">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold tracking-wide text-white uppercase ring-1 ring-white/30 backdrop-blur">
          {kid ? ui.kidEye[lang] : ui.parentEye[lang]} · Duyum
        </p>
        <h1 className="text-[2.6rem] leading-[1.02] !text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-7xl">
          {c.title[lang][0]}
          <span className={`rounded-2xl px-2 ${kid ? "bg-sun text-ink" : "bg-grape text-white"}`}>{c.title[lang][1]}</span>
          {c.title[lang][2]}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{c.text[lang]}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/qebul" className="!px-8 !py-4 text-base">
            {kid ? ui.cta[lang] : ui.freeVisit[lang]}
          </ButtonLink>
          <ButtonLink href="/kesf-oyunlari" variant="light" className="!px-8 !py-4 text-base">
            {c.primary[lang]}
          </ButtonLink>
        </div>
      </div>

      {/* aşağıda 3 şüşə kart */}
      <div className="relative z-20 mx-auto grid w-full max-w-5xl grid-cols-1 gap-3 px-4 pb-24 sm:grid-cols-3 sm:pb-8">
        {c.cards.map((card) => (
          <div
            key={card.title.az}
            className="flex items-center gap-3 rounded-3xl bg-white/18 p-4 text-left text-white ring-1 ring-white/35 backdrop-blur-md"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/90 text-2xl">{card.icon}</span>
            <span>
              <span className="block font-display text-lg leading-tight">{card.title[lang]}</span>
              <span className="block text-sm text-white/85">{card.text[lang]}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
