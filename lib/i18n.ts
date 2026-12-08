import type { L, Lang } from "./types";

export const t = (text: L, lang: Lang) => text[lang];

/** Bütün sabit interfeys mətnləri bir yerdə */
export const ui = {
  nav: {
    home: { az: "Ana səhifə", ru: "Главная" },
    services: { az: "Xidmətlər", ru: "Услуги" },
    specialists: { az: "Mütəxəssislər", ru: "Специалисты" },
    games: { az: "Kəşf oyunları", ru: "Игры-открытия" },
    about: { az: "Haqqımızda", ru: "О нас" },
    contact: { az: "Əlaqə", ru: "Контакты" },
  },
  cta: { az: "Qəbula yazıl", ru: "Записаться" },
  freeVisit: { az: "Pulsuz ilk görüş", ru: "Бесплатная первая встреча" },
  kidEye: { az: "Uşaq gözü", ru: "Ребёнок" },
  parentEye: { az: "Valideyn gözü", ru: "Родитель" },
  modeLabel: { az: "Saytı kimin gözü ilə görürsən?", ru: "Чьими глазами смотреть сайт?" },
  trust: {
    az: "Lisenziyalı mütəxəssislər · 8 il təcrübə · 1200+ ailə",
    ru: "Лицензированные специалисты · 8 лет опыта · 1200+ семей",
  },
  callSpecialist: { az: "Alo, mütəxəssis", ru: "Алло, специалист" },
  writeWhatsapp: { az: "WhatsApp ilə yaz", ru: "Написать в WhatsApp" },
  menu: { az: "Menyu", ru: "Меню" },
  close: { az: "Bağla", ru: "Закрыть" },
  more: { az: "Ətraflı", ru: "Подробнее" },
  allServices: { az: "Bütün xidmətlər", ru: "Все услуги" },
  allSpecialists: { az: "Bütün mütəxəssislər", ru: "Все специалисты" },
  years: { az: "il təcrübə", ru: "лет опыта" },
  ages: { az: "yaş", ru: "лет" },
  specialist: { az: "Mütəxəssis", ru: "Специалист" },
  footerAbout: {
    az: "Uşaqların nitq, emosional, sosial və hərəkət inkişafı üçün oyunla işləyən mərkəz.",
    ru: "Центр, который через игру помогает развитию речи, эмоций, общения и движения у детей.",
  },
  rights: { az: "Bütün hüquqlar qorunur.", ru: "Все права защищены." },
  workHours: { az: "İş saatları", ru: "Часы работы" },
  address: { az: "Ünvan", ru: "Адрес" },
  pages: { az: "Səhifələr", ru: "Страницы" },
};
