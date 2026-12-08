"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { submitMessage } from "@/app/(site)/actions";
import type { SiteInfo } from "@/lib/types";
import { PageHead } from "./page-head";
import { usePrefs } from "./prefs";
import { PhoneIcon, WhatsappIcon } from "./ui";

export function ContactView({ site }: { site: SiteInfo }) {
  const { lang } = usePrefs();
  const az = lang === "az";
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (form.name.trim().length < 2 || form.contact.trim().length < 5 || form.message.trim().length < 5) {
      setError(az ? "Zəhmət olmasa bütün xanaları doldurun." : "Пожалуйста, заполните все поля.");
      return;
    }
    setError("");
    startTransition(async () => {
      const res = await submitMessage({ ...form, lang });
      if (res.ok) setSent(true);
      else setError(az ? "Göndərmək alınmadı, bir az sonra yenidən yoxlayın." : "Не удалось отправить, попробуйте позже.");
    });
  }

  const cards = [
    { icon: <PhoneIcon />, t: az ? "Telefon" : "Телефон", v: site.phoneDisplay, href: `tel:${site.phone}` },
    { icon: <WhatsappIcon />, t: "WhatsApp", v: az ? "Bir kliklə yazın" : "Написать в один клик", href: `https://wa.me/${site.whatsapp}` },
    { icon: <span>✉️</span>, t: "E-poçt", v: site.email, href: `mailto:${site.email}` },
    { icon: <span>📷</span>, t: "Instagram", v: `@${site.instagram}`, href: `https://instagram.com/${site.instagram}` },
  ];
  const input = "w-full rounded-2xl border-2 border-olive/10 bg-cream px-4 py-3 outline-none transition focus:border-grape focus:bg-paper";

  return (
    <>
      <PageHead
        kid={{
          emoji: "💌",
          title: { az: "Bizə yaz!", ru: "Напиши нам!" },
          text: { az: "Sualın var? Valideyninlə birlikdə yaz, cavab verəcəyik.", ru: "Есть вопрос? Напиши вместе с родителями — мы ответим." },
        }}
        parent={{
          title: { az: "Əlaqə", ru: "Контакты" },
          text: { az: "Sualınızı yazın, iş saatlarında 1 saat ərzində cavab veririk.", ru: "Напишите вопрос — в рабочее время ответим в течение часа." },
        }}
      />
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <a key={c.t} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-4 rounded-3xl bg-paper p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sun-soft text-xl text-terra-dark">{c.icon}</span>
              <span className="min-w-0">
                <span className="block text-sm text-olive/60">{c.t}</span>
                <span className="block truncate font-bold">{c.v}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[2rem] bg-paper shadow-soft">
            <div className="relative aspect-[16/10]">
              <Image src="/img/baku-map.jpg" alt={site.address[lang]} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              <span className="absolute top-[46%] left-[50%] grid h-12 w-12 -translate-x-1/2 -translate-y-full animate-float place-items-center rounded-full bg-terra text-2xl text-white shadow-lift">📍</span>
            </div>
            <div className="grid gap-4 p-6 sm:grid-cols-2">
              <div>
                <p className="text-sm text-olive/60">{az ? "Ünvan" : "Адрес"}</p>
                <p className="font-bold">{site.address[lang]}</p>
                <p className="mt-1 text-sm text-olive/70">{az ? "«Nərimanov» metrosundan 5 dəq piyada" : "5 минут пешком от м. «Нариманов»"}</p>
              </div>
              <div>
                <p className="text-sm text-olive/60">{az ? "İş saatları" : "Часы работы"}</p>
                <p className="font-bold">{site.hours[lang]}</p>
                <p className="mt-1 text-sm text-olive/70">{az ? "Pulsuz parkinq var" : "Есть бесплатная парковка"}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-paper p-6 shadow-soft sm:p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <span className="grid h-20 w-20 animate-pop place-items-center rounded-full bg-sun text-4xl">✓</span>
                <h2 className="mt-5 text-3xl">{az ? "Mesajınız alındı!" : "Сообщение получено!"}</h2>
                <p className="mt-2 text-olive/75">{az ? "Tezliklə cavab verəcəyik." : "Скоро ответим."}</p>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(form.message)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white"
                >
                  <WhatsappIcon /> {az ? "WhatsApp-da da yaz" : "Написать и в WhatsApp"}
                </a>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-4">
                <h2 className="text-3xl">{az ? "Sual verin" : "Задайте вопрос"}</h2>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-bold">{az ? "Adınız" : "Ваше имя"}</span>
                  <input className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-bold">{az ? "Telefon və ya e-poçt" : "Телефон или e-mail"}</span>
                  <input className={input} value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-bold">{az ? "Mesaj" : "Сообщение"}</span>
                  <textarea className={`${input} min-h-36`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </label>
                {error && <p className="text-sm text-terra-dark">{error}</p>}
                <button type="submit" disabled={pending} className="w-full rounded-full bg-terra py-3.5 font-bold text-white shadow-soft hover:bg-terra-dark disabled:opacity-60">
                  {pending ? (az ? "Göndərilir…" : "Отправляем…") : az ? "Göndər" : "Отправить"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
