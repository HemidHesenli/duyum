"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { submitBooking } from "@/app/(site)/actions";
import { ui } from "@/lib/i18n";
import type { Service, SiteInfo, Specialist } from "@/lib/types";
import { PageHead } from "./page-head";
import { usePrefs } from "./prefs";
import { WhatsappIcon } from "./ui";

const SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

/** Bakı vaxtı ilə bu günün tarixi (server UTC-də, ziyarətçi başqa saat qurşağında ola bilər) */
function bakuToday() {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Baku", year: "numeric", month: "2-digit", day: "2-digit" })
    .format(new Date())
    .split("-")
    .map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

function nextDays(n: number) {
  const out: Date[] = [];
  const d = bakuToday();
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) out.push(new Date(d)); // bazar günü işləmirik
  }
  return out;
}

const dayNames = {
  az: ["B.", "B.e", "Ç.a", "Ç.", "C.a", "C.", "Ş."],
  ru: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
};
const monthNames = {
  az: ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avq", "sen", "okt", "noy", "dek"],
  ru: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
};

/** Gün və saat üçün sabit "dolu" saatlar (mock) */
function isBusy(day: Date, slot: string) {
  return (day.getDate() * 7 + SLOTS.indexOf(slot) * 3) % 5 === 0;
}

export function BookingView({ services, specialists, site }: { services: Service[]; specialists: Specialist[]; site: SiteInfo }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  const params = useSearchParams();
  const fromTest = params.get("menbe") === "test";
  const days = useMemo(() => nextDays(10), []);

  const [form, setForm] = useState({
    parentName: "",
    phone: "+994 ",
    childName: "",
    childAge: params.get("yas")?.split("-")[0] ?? "",
    service: services.some((s) => s.slug === params.get("xidmet")) ? params.get("xidmet")! : "",
    specialist: specialists.some((p) => p.slug === params.get("mutexessis")) ? params.get("mutexessis")! : "",
    day: "",
    slot: "",
    note: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));
  const svc = services.find((s) => s.slug === form.service);
  const sp = specialists.find((p) => p.slug === form.specialist);
  const dayObj = days.find((d) => d.toISOString() === form.day);
  const fmtDay = (d: Date) => `${d.getDate()} ${monthNames[lang][d.getMonth()]}`;

  function validate() {
    const e: Record<string, string> = {};
    if (form.parentName.trim().length < 2) e.parentName = az ? "Adınızı yazın" : "Укажите имя";
    if (form.phone.replace(/\D/g, "").length < 12) e.phone = az ? "Nömrəni tam yazın: +994 XX XXX XX XX" : "Полный номер: +994 XX XXX XX XX";
    if (!form.childAge) e.childAge = az ? "Yaşı seçin" : "Выберите возраст";
    if (!form.day || !form.slot) e.when = az ? "Gün və saat seçin" : "Выберите день и время";
    if (!form.consent) e.consent = az ? "Razılıq lazımdır" : "Нужно согласие";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate() || !dayObj) return;
    startTransition(async () => {
      const res = await submitBooking({
        parentName: form.parentName,
        phone: form.phone,
        childName: form.childName,
        childAge: form.childAge,
        service: form.service,
        specialist: form.specialist,
        date: ymd(dayObj),
        slot: form.slot,
        note: form.note,
        source: fromTest ? "test" : "site",
        testId: params.get("test") ?? "",
        lang,
      });
      if (!res.ok) {
        setErrors({
          server:
            res.error === "phone"
              ? az ? "Nömrəni yoxlayın: +994 XX XXX XX XX" : "Проверьте номер: +994 XX XXX XX XX"
              : az ? "Göndərmək alınmadı. Bir az sonra yenidən yoxlayın və ya zəng edin." : "Не удалось отправить. Попробуйте позже или позвоните.",
        });
        return;
      }
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const waText = encodeURIComponent(
    az
      ? `Salam! Saytdan qəbula yazıldım.\nValideyn: ${form.parentName}\nUşaq: ${form.childName || "-"} (${form.childAge} yaş)\nXidmət: ${svc?.parent.name.az ?? "Pulsuz ilk görüş"}\nVaxt: ${dayObj ? fmtDay(dayObj) : ""} ${form.slot}`
      : `Здравствуйте! Записался(-ась) через сайт.\nРодитель: ${form.parentName}\nРебёнок: ${form.childName || "-"} (${form.childAge} лет)\nУслуга: ${svc?.parent.name.ru ?? "Бесплатная встреча"}\nВремя: ${dayObj ? fmtDay(dayObj) : ""} ${form.slot}`,
  );

  const input = "w-full rounded-2xl border-2 border-olive/10 bg-cream px-4 py-3 outline-none transition focus:border-grape focus:bg-paper";
  const err = (k: string) => errors[k] && <p className="mt-1 text-sm text-terra-dark">{errors[k]}</p>;

  if (sent) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <span className="inline-grid h-24 w-24 animate-pop place-items-center rounded-full bg-sun text-5xl shadow-lift">✓</span>
        <h1 className="mt-6 text-4xl sm:text-5xl">{az ? "Sorğunuz qəbul olundu!" : "Заявка принята!"}</h1>
        <p className="mt-4 text-lg text-olive/80">
          {az
            ? `${form.parentName}, ${dayObj ? fmtDay(dayObj) : ""} saat ${form.slot} üçün yeriniz saxlanıldı. Koordinatorumuz 1 saat ərzində zəng edib təsdiqləyəcək.`
            : `${form.parentName}, место на ${dayObj ? fmtDay(dayObj) : ""} в ${form.slot} забронировано. Координатор позвонит в течение часа для подтверждения.`}
        </p>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${waText}`}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-4 font-bold text-white shadow-lift"
        >
          <WhatsappIcon /> {az ? "WhatsApp-da da yaz" : "Написать и в WhatsApp"}
        </a>
      </section>
    );
  }

  return (
    <>
      <PageHead
        crumbs={[{ href: "/qebul", label: ui.cta }]}
        kid={{
          emoji: "📅",
          title: { az: "Qəbula yazıl", ru: "Записаться" },
          text: { az: "Bu hissəni valideyninlə birlikdə doldur. Biz səni gözləyirik!", ru: "Заполни это вместе с родителями. Мы тебя ждём!" },
        }}
        parent={{
          title: { az: "Qəbula yazılma", ru: "Запись на приём" },
          text: {
            az: "İlk görüş pulsuzdur və 45 dəqiqə çəkir. Vaxtı seçin, koordinatorumuz 1 saat ərzində zəng edib təsdiqləyəcək.",
            ru: "Первая встреча бесплатна и длится 45 минут. Выберите время, координатор позвонит в течение часа для подтверждения.",
          },
        }}
      />
      <section className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
        <form onSubmit={submit} noValidate className="min-w-0 space-y-8 rounded-[2rem] bg-paper p-6 shadow-soft sm:p-10">
          {fromTest && (
            <p className="rounded-2xl bg-grape-soft p-4 text-sm font-bold text-grape">
              {az ? "İnkişaf testinin nəticəsinə görə uyğun xidməti əvvəlcədən seçdik." : "По результатам теста мы заранее выбрали подходящую услугу."}
            </p>
          )}
          <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-4 font-display text-2xl text-grape">1. {az ? "Siz və övladınız" : "Вы и ребёнок"}</legend>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">{az ? "Adınız *" : "Ваше имя *"}</span>
              <input className={input} value={form.parentName} onChange={(e) => set("parentName", e.target.value)} autoComplete="name" />
              {err("parentName")}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">{az ? "Telefon *" : "Телефон *"}</span>
              <input className={input} value={form.phone} onChange={(e) => set("phone", e.target.value)} inputMode="tel" autoComplete="tel" />
              {err("phone")}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">{az ? "Uşağın adı" : "Имя ребёнка"}</span>
              <input className={input} value={form.childName} onChange={(e) => set("childName", e.target.value)} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">{az ? "Uşağın yaşı *" : "Возраст ребёнка *"}</span>
              <select className={input} value={form.childAge} onChange={(e) => set("childAge", e.target.value)}>
                <option value="">—</option>
                {[2, 3, 4, 5, 6, 7, 8].map((a) => <option key={a} value={a}>{a} {ui.ages[lang]}</option>)}
              </select>
              {err("childAge")}
            </label>
          </fieldset>

          <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-4 font-display text-2xl text-grape">2. {az ? "Xidmət" : "Услуга"}</legend>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">{az ? "Xidmət" : "Услуга"}</span>
              <select className={input} value={form.service} onChange={(e) => set("service", e.target.value)}>
                <option value="">{az ? "Bilmirəm, ilk görüşdə qərar verək" : "Не знаю, решим на встрече"}</option>
                {services.map((s) => <option key={s.slug} value={s.slug}>{s.emoji} {s.parent.name[lang]}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">{ui.specialist[lang]}</span>
              <select className={input} value={form.specialist} onChange={(e) => set("specialist", e.target.value)}>
                <option value="">{az ? "Fərqi yoxdur" : "Без разницы"}</option>
                {specialists.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              </select>
            </label>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="mb-4 font-display text-2xl text-grape">3. {az ? "Gün və saat" : "День и время"}</legend>
            <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2">
              {days.map((d) => {
                const active = form.day === d.toISOString();
                return (
                  <button
                    key={d.toISOString()}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, day: d.toISOString(), slot: "" }))}
                    className={`flex w-16 shrink-0 snap-start flex-col items-center rounded-2xl py-3 transition ${active ? "bg-grape text-white shadow-soft" : "bg-cream hover:bg-sand"}`}
                  >
                    <span className="text-xs opacity-70">{dayNames[lang][d.getDay()]}</span>
                    <span className="font-display text-2xl">{d.getDate()}</span>
                    <span className="text-xs opacity-70">{monthNames[lang][d.getMonth()]}</span>
                  </button>
                );
              })}
            </div>
            {dayObj && (
              <div className="mt-4 grid animate-fade-up grid-cols-3 gap-2 sm:grid-cols-5">
                {SLOTS.map((s) => {
                  const busy = isBusy(dayObj, s);
                  const active = form.slot === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={busy}
                      onClick={() => set("slot", s)}
                      className={`rounded-xl py-2.5 text-sm font-bold transition ${
                        busy ? "cursor-not-allowed bg-sand text-olive/30 line-through" : active ? "bg-sun text-ink shadow-soft" : "bg-cream hover:bg-sun-soft"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            )}
            {err("when")}
          </fieldset>

          <label className="block">
            <span className="mb-1.5 block text-sm font-bold">{az ? "Nə sizi narahat edir? (istəyə görə)" : "Что вас беспокоит? (по желанию)"}</span>
            <textarea className={`${input} min-h-28`} value={form.note} onChange={(e) => set("note", e.target.value)} />
          </label>

          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 h-5 w-5 accent-grape" />
            <span>
              {az
                ? "Məlumatlarımın yalnız qəbulu təşkil etmək üçün istifadə olunmasına razıyam. Onlar üçüncü tərəflərə verilmir."
                : "Согласен(-на), что мои данные используются только для организации приёма и не передаются третьим лицам."}
              {err("consent")}
            </span>
          </label>

          {err("server")}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-terra py-4 text-lg font-bold text-white shadow-soft transition hover:bg-terra-dark active:scale-[0.99] disabled:opacity-60"
          >
            {pending ? (az ? "Göndərilir…" : "Отправляем…") : az ? "Yeri saxla" : "Забронировать"}
          </button>
        </form>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] bg-grape p-7 text-white shadow-lift">
            <p className="text-sm text-white/70">{az ? "Sizin seçim" : "Ваш выбор"}</p>
            <p className="mt-2 font-display text-2xl">{svc ? `${svc.emoji} ${svc.parent.name[lang]}` : ui.freeVisit[lang]}</p>
            <dl className="mt-5 space-y-2 border-t border-white/15 pt-5 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-white/70">{ui.specialist[lang]}</dt><dd className="text-right font-bold">{sp?.name ?? "—"}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-white/70">{az ? "Vaxt" : "Время"}</dt><dd className="font-bold">{dayObj ? `${fmtDay(dayObj)} · ${form.slot || "…"}` : "—"}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-white/70">{az ? "İlk görüş" : "Первая встреча"}</dt><dd className="font-bold text-sun">{az ? "Pulsuz" : "Бесплатно"}</dd></div>
            </dl>
          </div>
          <div className="rounded-[2rem] bg-paper p-6 text-sm leading-relaxed shadow-soft">
            <p className="font-bold">{az ? "Yazmaq istəmirsiniz?" : "Не хотите заполнять?"}</p>
            <p className="mt-1 text-olive/70">{az ? "Zəng edin və ya WhatsApp-a yazın:" : "Позвоните или напишите в WhatsApp:"}</p>
            <a href={`tel:${site.phone}`} className="mt-3 block font-display text-2xl text-grape">{site.phoneDisplay}</a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 font-bold text-[#1a9e4b]">
              <WhatsappIcon /> WhatsApp
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}
