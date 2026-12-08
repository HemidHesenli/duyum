"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { saveTestResult } from "@/app/(site)/actions";
import type { AgeGroup, DevQuestion, FeelRound, SoundRound } from "@/lib/mock/games";
import { STAMPS_FOR_BADGE } from "@/lib/mock/games";
import { useStamps } from "@/lib/stamps";
import type { L, Lang, Service } from "@/lib/types";
import { PageHead } from "./page-head";
import { usePrefs } from "./prefs";
import { ButtonLink, toneClasses } from "./ui";

type Props = {
  soundRounds: SoundRound[];
  feelRounds: FeelRound[];
  feelings: { emoji: string; name: L }[];
  devTest: AgeGroup[];
  services: Service[];
};

export function GamesView(props: Props) {
  const { mode } = usePrefs();
  return (
    <>
      <PageHead
        kid={{
          emoji: "🎮",
          title: { az: "Kəşf oyunları", ru: "Игры-открытия" },
          text: {
            az: "Oyna, düz cavabı tap və kəşf möhürü topla. 5 möhür toplayan Balaca Kəşfiyyatçı nişanı alır!",
            ru: "Играй, находи правильный ответ и собирай печати. Кто соберёт 5 печатей, получит значок Маленького исследователя!",
          },
        }}
        parent={{
          title: { az: "İnkişaf testi", ru: "Тест развития" },
          text: {
            az: "Övladınız yaşına uyğun inkişaf edirmi? 8 qısa sual, 2 dəqiqə. Nəticə diaqnoz deyil, hansı sahəyə diqqət lazım olduğunu göstərən istiqamətdir.",
            ru: "Развивается ли ребёнок по возрасту? 8 коротких вопросов, 2 минуты. Результат — не диагноз, а ориентир, какой области нужно внимание.",
          },
        }}
      />
      {mode === "kid" ? <KidGames {...props} /> : <DevTest groups={props.devTest} services={props.services} />}
    </>
  );
}

/* ---------- kiçik səs effektləri (fayl yoxdur, brauzer özü çalır) ---------- */
function beep(ok: boolean) {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const notes = ok ? [523, 659, 784] : [300, 220];
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = ok ? "triangle" : "sine";
      o.frequency.value = f;
      const t = ctx.currentTime + i * 0.11;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.25);
    });
    window.setTimeout(() => ctx.close(), 900);
  } catch {
    /* səs işləmirsə oyun yenə davam edir */
  }
}

function say(text: string, lang: Lang) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "ru" ? "ru-RU" : "tr-TR";
  u.rate = 0.9;
  u.pitch = 1.3;
  window.speechSynthesis.speak(u);
}

/* ---------------- Uşaq gözü: 2 oyun ---------------- */

function KidGames({ soundRounds, feelRounds, feelings }: Props) {
  const { lang } = usePrefs();
  const az = lang === "az";
  const { stamps, reset } = useStamps();
  const count = stamps.length;
  const badge = count >= STAMPS_FOR_BADGE;

  return (
    <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
      {/* möhür lövhəsi */}
      <div className="flex flex-col items-center gap-5 rounded-[2rem] bg-paper p-6 shadow-soft sm:flex-row sm:justify-between">
        <div>
          <p className="font-display text-2xl text-grape">{az ? "Mənim möhürlərim" : "Мои печати"}</p>
          <p className="text-sm text-olive/70">
            {badge
              ? az ? "Sən artıq Balaca Kəşfiyyatçısan! 🏅" : "Ты уже Маленький исследователь! 🏅"
              : az ? `Nişana ${STAMPS_FOR_BADGE - count} möhür qalıb` : `До значка осталось ${STAMPS_FOR_BADGE - count}`}
          </p>
        </div>
        <ol className="flex gap-2" aria-label={`${Math.min(count, STAMPS_FOR_BADGE)}/${STAMPS_FOR_BADGE}`}>
          {Array.from({ length: STAMPS_FOR_BADGE }, (_, i) => (
            <li
              key={i}
              className={`grid h-12 w-12 place-items-center rounded-full border-[3px] border-dashed text-xl sm:h-14 sm:w-14 ${
                i < count ? "animate-pop border-transparent bg-sun shadow-soft" : "border-olive/20"
              }`}
            >
              {i < count ? "⭐" : ""}
            </li>
          ))}
        </ol>
        {count > 0 && (
          <button type="button" onClick={reset} className="text-xs text-olive/50 underline hover:text-olive">
            {az ? "Yenidən başla" : "Начать заново"}
          </button>
        )}
      </div>

      {badge && (
        <div className="mt-6 flex animate-pop items-center gap-5 rounded-[2rem] bg-grape p-6 text-white shadow-lift">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-sun text-4xl ring-8 ring-sun/30">🏅</span>
          <div>
            <p className="font-display text-3xl">{az ? "Balaca Kəşfiyyatçı nişanı!" : "Значок Маленького исследователя!"}</p>
            <p className="text-white/85">{az ? "Bu nişanı Duyum-a gələndə göstər, sənə hədiyyə var 🎁" : "Покажи этот значок в Duyum — тебя ждёт подарок 🎁"}</p>
          </div>
        </div>
      )}

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <SoundGame rounds={soundRounds} />
        <FeelGame rounds={feelRounds} feelings={feelings} />
      </div>
    </section>
  );
}

function GameCard({ title, subtitle, tone, children }: { title: string; subtitle: string; tone: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[2rem] bg-paper shadow-soft ring-1 ring-olive/5">
      <div className={`px-6 py-5 ${tone}`}>
        <h2 className="text-3xl">{title}</h2>
        <p className="text-sm text-olive/75">{subtitle}</p>
      </div>
      <div className="flex flex-1 flex-col p-6">{children}</div>
    </div>
  );
}

function Progress({ i, n }: { i: number; n: number }) {
  return (
    <div className="mb-5 flex gap-1.5" aria-hidden>
      {Array.from({ length: n }, (_, k) => (
        <span key={k} className={`h-2 flex-1 rounded-full ${k < i ? "bg-moss" : k === i ? "bg-sun" : "bg-sand"}`} />
      ))}
    </div>
  );
}

function SoundGame({ rounds }: { rounds: SoundRound[] }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  const { add } = useStamps();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const done = i >= rounds.length;
  const r = rounds[Math.min(i, rounds.length - 1)];
  const correct = picked === r.answer;

  function choose(emoji: string) {
    if (picked && correct) return;
    setPicked(emoji);
    const ok = emoji === r.answer;
    beep(ok);
    if (ok) add(`ses-${i}`);
  }

  return (
    <GameCard tone="bg-sun-soft" title={az ? "Kim belə deyir?" : "Кто так говорит?"} subtitle={az ? "Səsi dinlə və heyvanı tap" : "Послушай звук и найди животное"}>
      {done ? (
        <Finished onAgain={() => { setI(0); setPicked(null); }} />
      ) : (
        <>
          <Progress i={i} n={rounds.length} />
          <button
            type="button"
            onClick={() => say(r.sound[lang], lang)}
            className="mx-auto flex items-center gap-3 rounded-full bg-sun px-6 py-4 font-display text-2xl text-ink shadow-soft transition active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden><path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4Zm-2.5-9v2.1a7 7 0 0 1 0 13.8V21a9 9 0 0 0 0-18Z" /></svg>
            «{r.sound[lang]}»
          </button>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {r.options.map((o) => {
              const isPicked = picked === o.emoji;
              const state = isPicked ? (o.emoji === r.answer ? "ok" : "no") : null;
              return (
                <button
                  key={o.emoji}
                  type="button"
                  onClick={() => choose(o.emoji)}
                  className={`flex flex-col items-center rounded-3xl border-4 p-4 transition active:scale-95 ${
                    state === "ok" ? "animate-pop border-moss bg-[#e6e9dc]" : state === "no" ? "animate-wiggle border-terra/60 bg-[#f7e4d6]" : "border-transparent bg-sand hover:border-sun"
                  }`}
                >
                  <span className="text-5xl">{o.emoji}</span>
                  <span className="mt-1 font-bold">{o.name[lang]}</span>
                </button>
              );
            })}
          </div>
          <Feedback picked={picked} correct={correct} onNext={() => { setI(i + 1); setPicked(null); }} />
        </>
      )}
    </GameCard>
  );
}

function FeelGame({ rounds, feelings }: { rounds: FeelRound[]; feelings: { emoji: string; name: L }[] }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  const { add } = useStamps();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const done = i >= rounds.length;
  const r = rounds[Math.min(i, rounds.length - 1)];
  const correct = picked === r.answer;

  function choose(emoji: string) {
    if (picked && correct) return;
    setPicked(emoji);
    const ok = emoji === r.answer;
    beep(ok);
    if (ok) add(`hiss-${i}`);
  }

  return (
    <GameCard tone="bg-grape-soft" title={az ? "Bu üz nə hiss edir?" : "Что чувствует это лицо?"} subtitle={az ? "Hekayəni oxu, hissi tap" : "Прочитай историю, найди чувство"}>
      {done ? (
        <Finished onAgain={() => { setI(0); setPicked(null); }} />
      ) : (
        <>
          <Progress i={i} n={rounds.length} />
          <div className="flex items-center gap-4 rounded-3xl bg-sand p-5">
            <span className="text-6xl">{r.hero}</span>
            <p className="font-display text-2xl leading-snug text-olive">{r.story[lang]}</p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {feelings.map((f) => {
              const isPicked = picked === f.emoji;
              const state = isPicked ? (f.emoji === r.answer ? "ok" : "no") : null;
              return (
                <button
                  key={f.emoji}
                  type="button"
                  onClick={() => choose(f.emoji)}
                  className={`flex flex-col items-center rounded-3xl border-4 px-1 py-3 transition active:scale-95 ${
                    state === "ok" ? "animate-pop border-moss bg-[#e6e9dc]" : state === "no" ? "animate-wiggle border-terra/60 bg-[#f7e4d6]" : "border-transparent bg-sand hover:border-grape/40"
                  }`}
                >
                  <span className="text-4xl">{f.emoji}</span>
                  <span className="mt-1 text-xs font-bold">{f.name[lang]}</span>
                </button>
              );
            })}
          </div>
          <Feedback picked={picked} correct={correct} onNext={() => { setI(i + 1); setPicked(null); }} />
        </>
      )}
    </GameCard>
  );
}

function Feedback({ picked, correct, onNext }: { picked: string | null; correct: boolean; onNext: () => void }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  return (
    <div className="mt-auto flex min-h-16 items-center justify-between gap-3 pt-6" aria-live="polite">
      {picked && (
        <>
          <p className={`font-bold ${correct ? "text-moss" : "text-terra-dark"}`}>
            {correct ? (az ? "Afərin! +1 möhür ⭐" : "Молодец! +1 печать ⭐") : az ? "Yenə bax, bacararsan!" : "Попробуй ещё, получится!"}
          </p>
          {correct && (
            <button type="button" onClick={onNext} className="rounded-full bg-grape px-5 py-2.5 font-bold text-white shadow-soft">
              {az ? "Növbəti →" : "Дальше →"}
            </button>
          )}
        </>
      )}
    </div>
  );
}

function Finished({ onAgain }: { onAgain: () => void }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
      <span className="animate-pop text-7xl">🎉</span>
      <p className="mt-4 font-display text-3xl text-grape">{az ? "Hamısını tapdın!" : "Ты всё нашёл!"}</p>
      <button type="button" onClick={onAgain} className="mt-6 rounded-full bg-sand px-5 py-2.5 font-bold">
        {az ? "Yenidən oyna" : "Сыграть ещё"}
      </button>
    </div>
  );
}

/* ---------------- Valideyn gözü: inkişaf testi ---------------- */

const areaNames: Record<DevQuestion["area"], L> = {
  nitq: { az: "Nitq", ru: "Речь" },
  emosiya: { az: "Emosiyalar", ru: "Эмоции" },
  dostluq: { az: "Ünsiyyət", ru: "Общение" },
  herekat: { az: "Hərəkət", ru: "Движение" },
};

function scoreTest(group: AgeGroup, ans: boolean[]) {
  const byArea = (Object.keys(areaNames) as DevQuestion["area"][]).map((area) => {
    const idx = group.questions.map((q, k) => (q.area === area ? k : -1)).filter((k) => k >= 0);
    const yes = idx.filter((k) => ans[k]).length;
    return { area, yes, total: idx.length };
  });
  const weakest = [...byArea].sort((a, b) => a.yes / a.total - b.yes / b.total)[0];
  const allGood = byArea.every((a) => a.yes === a.total);
  return { byArea, weakest, allGood };
}

function DevTest({ groups, services }: { groups: AgeGroup[]; services: Service[] }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  const [groupId, setGroupId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [testId, setTestId] = useState("");
  const group = groups.find((g) => g.id === groupId);
  const step = answers.length;
  const finished = group && step >= group.questions.length;

  const result = useMemo(() => (group && finished ? scoreTest(group, answers) : null), [group, finished, answers]);

  function answer(yes: boolean) {
    if (!group) return;
    const next = [...answers, yes];
    setAnswers(next);
    if (next.length === group.questions.length) {
      const r = scoreTest(group, next);
      // nəticə bazaya yazılır (admin paneldə görünür); alınmasa test yenə işləyir
      saveTestResult({ ageGroup: group.id, answers: next, weakestArea: r.weakest.area, allGood: r.allGood, lang })
        .then((res) => {
          if (res.ok) setTestId(res.id);
        })
        .catch(() => {});
    }
  }

  const restart = () => {
    setGroupId(null);
    setAnswers([]);
    setTestId("");
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="rounded-[2rem] bg-paper p-6 shadow-lift ring-1 ring-olive/5 sm:p-10">
        {!group && (
          <>
            <p className="text-sm font-bold tracking-wide text-terra uppercase">{az ? "Addım 1" : "Шаг 1"}</p>
            <h2 className="mt-1 text-3xl">{az ? "Övladınız neçə yaşındadır?" : "Сколько лет ребёнку?"}</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {groups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGroupId(g.id)}
                  className="rounded-3xl border-2 border-olive/10 bg-cream px-4 py-6 font-display text-2xl text-grape transition hover:border-grape hover:bg-grape-soft"
                >
                  {g.label[lang]}
                </button>
              ))}
            </div>
          </>
        )}

        {group && !finished && (
          <>
            <div className="flex items-center justify-between text-sm text-olive/60">
              <span>{group.label[lang]} · {areaNames[group.questions[step].area][lang]}</span>
              <span>{step + 1} / {group.questions.length}</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand">
              <div className="h-full rounded-full bg-grape transition-all duration-500" style={{ width: `${(step / group.questions.length) * 100}%` }} />
            </div>
            <h2 key={step} className="mt-8 animate-fade-up text-3xl sm:text-4xl">{group.questions[step].text[lang]}</h2>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <button type="button" onClick={() => answer(true)} className="rounded-3xl bg-moss py-5 text-lg font-bold text-white shadow-soft transition hover:brightness-110 active:scale-[0.98]">
                {az ? "Hə" : "Да"}
              </button>
              <button type="button" onClick={() => answer(false)} className="rounded-3xl bg-sand py-5 text-lg font-bold text-olive transition hover:bg-sand-deep active:scale-[0.98]">
                {az ? "Hələ yox" : "Пока нет"}
              </button>
            </div>
            <div className="mt-6 flex justify-between text-sm">
              <button type="button" onClick={() => (step === 0 ? restart() : setAnswers(answers.slice(0, -1)))} className="text-olive/60 hover:text-olive">
                ← {az ? "Geri" : "Назад"}
              </button>
            </div>
          </>
        )}

        {result && group && (
          <div className="animate-fade-up">
            <p className="text-sm font-bold tracking-wide text-terra uppercase">{az ? "Nəticə" : "Результат"} · {group.label[lang]}</p>
            <h2 className="mt-1 text-3xl sm:text-4xl">
              {result.allGood
                ? az ? "Övladınız yaşına uyğun inkişaf edir 🌱" : "Ребёнок развивается по возрасту 🌱"
                : az ? `${areaNames[result.weakest.area][lang]} sahəsinə diqqət yetirək` : `Обратим внимание на область «${areaNames[result.weakest.area][lang]}»`}
            </h2>
            <ul className="mt-8 space-y-4">
              {result.byArea.map((a) => {
                const pct = (a.yes / a.total) * 100;
                const color = pct === 100 ? "bg-moss" : pct >= 50 ? "bg-sun" : "bg-terra";
                return (
                  <li key={a.area}>
                    <div className="flex justify-between text-sm">
                      <span className="font-bold">{areaNames[a.area][lang]}</span>
                      <span className="text-olive/60">{a.yes}/{a.total}</span>
                    </div>
                    <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-sand">
                      <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.max(pct, 6)}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
            {!result.allGood && (() => {
              const s = services.find((x) => x.slug === result.weakest.area);
              return s ? (
                <Link href={`/xidmetler/${s.slug}`} className={`mt-8 flex items-center gap-4 rounded-3xl p-5 ${toneClasses[s.tone].soft}`}>
                  <span className="text-4xl">{s.emoji}</span>
                  <span>
                    <span className="block text-sm text-olive/70">{az ? "Uyğun xidmət" : "Подходящая услуга"}</span>
                    <span className="font-display text-2xl text-grape">{s.parent.name[lang]}</span>
                  </span>
                </Link>
              ) : null;
            })()}
            <p className="mt-6 rounded-2xl bg-sand p-4 text-sm leading-relaxed text-olive/75">
              {az
                ? "Bu test diaqnoz qoymur. Hər uşaq öz tempində böyüyür. Pulsuz ilk görüşdə mütəxəssis uşağı oyunda müşahidə edib dəqiq fikir deyəcək."
                : "Этот тест не ставит диагноз. Каждый ребёнок растёт в своём темпе. На бесплатной встрече специалист понаблюдает за ребёнком в игре и даст точное заключение."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/qebul?xidmet=${result.allGood ? "" : result.weakest.area}&menbe=test&yas=${group.id}${testId ? `&test=${testId}` : ""}`}>
                {az ? "Pulsuz ilk görüşə yazıl" : "Записаться на бесплатную встречу"}
              </ButtonLink>
              <button type="button" onClick={restart} className="rounded-full border-2 border-olive/15 px-6 py-3 font-bold">
                {az ? "Yenidən" : "Заново"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
