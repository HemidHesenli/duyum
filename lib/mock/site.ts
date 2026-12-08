import type { Room, SiteInfo, Testimonial } from "../types";

/** Əlaqə məlumatları: hamısı uydurmadır, real data ilə əvəzlənməlidir */
export const site: SiteInfo = {
  phone: "+994501234567",
  phoneDisplay: "+994 50 123 45 67",
  whatsapp: "994501234567",
  instagram: "duyum.baku",
  email: "salam@duyum.az",
  address: {
    az: "Bakı, Nərimanov r., Təbriz küç. 45",
    ru: "Баку, Наримановский р-н, ул. Тебриз 45",
  },
  hours: { az: "B.e – Şənbə · 09:00–19:00", ru: "Пн – Сб · 09:00–19:00" },
  license: {
    az: "Səhiyyə Nazirliyinin lisenziyası № 0482 (2018)",
    ru: "Лицензия Министерства здравоохранения № 0482 (2018)",
  },
  stats: [
    { value: "8", label: { az: "il təcrübə", ru: "лет опыта" } },
    { value: "12", label: { az: "lisenziyalı mütəxəssis", ru: "лицензированных специалистов" } },
    { value: "1200+", label: { az: "ailə bizə güvənib", ru: "семей доверились нам" } },
    { value: "94%", label: { az: "valideyn irəliləyiş görür", ru: "родителей видят прогресс" } },
  ],
};

export const testimonials: Testimonial[] = [
  {
    name: "Günay M.",
    childAge: 4,
    rating: 5,
    serviceSlug: "nitq",
    text: {
      az: "Oğlum 4 yaşında «r» deyə bilmirdi. 3 aydan sonra öz adını düzgün deyir və hər seansa qaçaraq gedir. Aylıq hesabatlar çox rahatdır: nə etdiklərini görürəm.",
      ru: "Сын в 4 года не выговаривал «р». Через 3 месяца правильно говорит своё имя и бежит на каждое занятие. Ежемесячные отчёты очень удобны: вижу, что они делают.",
    },
  },
  {
    name: "Elvin Q.",
    childAge: 6,
    rating: 5,
    serviceSlug: "dostluq",
    text: {
      az: "Qızımız bağçada heç kimlə danışmırdı. Dostluq qrupundan sonra ad gününə 5 dostunu özü dəvət etdi. Ən çox xoşumuza gələn: uşağa təzyiq yoxdur.",
      ru: "Наша дочь ни с кем не разговаривала в садике. После группы дружбы сама пригласила 5 друзей на день рождения. Больше всего нравится: на ребёнка не давят.",
    },
  },
  {
    name: "Səbinə R.",
    childAge: 3,
    rating: 5,
    serviceSlug: "herekat",
    text: {
      az: "Sensor otaq möcüzədir. Rəşad müəllim evdə nə edəcəyimizi də öyrətdi. Uşaq artıq səs-küydən qorxmur, parka sevinə-sevinə gedir.",
      ru: "Сенсорная комната — чудо. Рашад муаллим научил, что делать дома. Ребёнок больше не боится шума и с радостью идёт в парк.",
    },
  },
];

export const rooms: Room[] = [
  {
    slug: "oyun",
    image: "/img/therapy-room.jpg",
    emoji: "🧸",
    area: 24,
    kid: {
      name: { az: "Sakit ağac evi", ru: "Тихий домик на дереве" },
      text: {
        az: "Burada oyuncaqlar danışır, biz də onlara qulaq asırıq.",
        ru: "Здесь игрушки разговаривают, а мы их слушаем.",
      },
    },
    parent: {
      name: { az: "Oyun terapiyası otağı", ru: "Комната игровой терапии" },
      text: {
        az: "Psixoloqun fərdi seansları üçün sakit, təbii işıqlı otaq. Valideyn qonşu otaqdan kamera ilə izləyə bilər.",
        ru: "Тихая комната с естественным светом для индивидуальных занятий с психологом. Родитель может наблюдать через камеру из соседней комнаты.",
      },
      features: [
        { az: "Səs izolyasiyası", ru: "Звукоизоляция" },
        { az: "Valideyn üçün kamera", ru: "Камера для родителей" },
        { az: "Təbii materiallar", ru: "Натуральные материалы" },
      ],
    },
  },
  {
    slug: "sensor",
    image: "/img/sensory-room.jpg",
    emoji: "🌈",
    area: 40,
    kid: {
      name: { az: "Hərəkət dağı", ru: "Гора движения" },
      text: {
        az: "Dırmaş, yellən, yumşaq toplarda üz! Zirvədə bayraq var.",
        ru: "Лезь, качайся, плавай в мягких шариках! На вершине флажок.",
      },
    },
    parent: {
      name: { az: "Sensor inteqrasiya zalı", ru: "Зал сенсорной интеграции" },
      text: {
        az: "Pikler üçbucağı, yelləncəklər, top hovuzu və tarazlıq yolu. Döşəmə 4 sm yumşaq örtüklüdür.",
        ru: "Треугольник Пиклер, качели, сухой бассейн и дорожка равновесия. Пол с мягким покрытием 4 см.",
      },
      features: [
        { az: "Sertifikatlı avadanlıq", ru: "Сертифицированное оборудование" },
        { az: "4 sm yumşaq döşəmə", ru: "Мягкий пол 4 см" },
        { az: "Hər gün dezinfeksiya", ru: "Ежедневная дезинфекция" },
      ],
    },
  },
  {
    slug: "qrup",
    image: "/img/workshop.jpg",
    emoji: "🤝",
    area: 32,
    kid: {
      name: { az: "Dostluq meydançası", ru: "Площадка дружбы" },
      text: {
        az: "Böyük masa, çoxlu oyun və yeni dostlar.",
        ru: "Большой стол, много игр и новые друзья.",
      },
    },
    parent: {
      name: { az: "Qrup və valideyn zalı", ru: "Зал для групп и родителей" },
      text: {
        az: "Səhərlər uşaq qrupları, axşamlar ayda iki dəfə pulsuz valideyn seminarları keçirilir.",
        ru: "Утром — детские группы, вечером дважды в месяц — бесплатные семинары для родителей.",
      },
      features: [
        { az: "6 uşağa qədər qrup", ru: "Группы до 6 детей" },
        { az: "Valideyn seminarları", ru: "Семинары для родителей" },
        { az: "Çay guşəsi", ru: "Чайный уголок" },
      ],
    },
  },
];
