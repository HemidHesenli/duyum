import type { Service } from "../types";

export const services: Service[] = [
  {
    slug: "nitq",
    emoji: "🏝️",
    tone: "sun",
    ages: "3–7",
    price: 40,
    priceUnit: { az: "seans", ru: "сеанс" },
    image: "/img/therapy-room.jpg",
    specialistSlugs: ["aynur"],
    kid: {
      place: { az: "Nitq adası", ru: "Остров речи" },
      tagline: { az: "Səslərlə oynayaq!", ru: "Играем со звуками!" },
      story: {
        az: "Bu adada hər səsin öz evi var. Gəmiylə üzürük, «r» səsini dəniz dalğasında, «ş» səsini küləkdə tapırıq.",
        ru: "На этом острове у каждого звука свой домик. Плывём на кораблике и ищем звук «р» в морской волне, а «ш» — в ветре.",
      },
      activities: [
        { emoji: "🎈", text: { az: "Şar üfürüb nəfəs oyunu", ru: "Дыхательная игра с шариком" } },
        { emoji: "🐍", text: { az: "İlan kimi «sss» deyirik", ru: "Шипим как змейка «ссс»" } },
        { emoji: "📚", text: { az: "Şəkilli nağıl danışırıq", ru: "Рассказываем сказку по картинкам" } },
        { emoji: "🪞", text: { az: "Güzgü qarşısında üz-göz oyunu", ru: "Гримасы перед зеркалом" } },
      ],
    },
    parent: {
      name: { az: "Loqopediya", ru: "Логопедия" },
      short: {
        az: "Səslərin tələffüzü, söz ehtiyatı və cümlə qurma. İlk görüşdə 45 dəqiqəlik diaqnostika, sonra fərdi plan.",
        ru: "Произношение звуков, словарный запас и построение фраз. На первой встрече — 45-минутная диагностика, затем индивидуальный план.",
      },
      how: {
        az: "Loqoped əvvəl uşağı oyun içində dinləyir: hansı səsləri əvəz edir, söz ehtiyatı nə qədərdir, cümləni necə qurur. Sonra valideynlə 15 dəqiqə nəticəni danışır və 8–12 seanslıq plan təklif edir.",
        ru: "Логопед сначала слушает ребёнка во время игры: какие звуки он заменяет, каков словарный запас, как строит фразы. Затем 15 минут обсуждает результаты с родителем и предлагает план на 8–12 занятий.",
      },
      steps: [
        { az: "Pulsuz ilk görüş və diaqnostika (45 dəq)", ru: "Бесплатная первая встреча и диагностика (45 мин)" },
        { az: "Fərdi plan və məqsədlər yazılı verilir", ru: "Индивидуальный план и цели — письменно" },
        { az: "Həftədə 2 seans, hər biri 40 dəqiqə", ru: "2 занятия в неделю по 40 минут" },
        { az: "Hər ay yazılı inkişaf hesabatı", ru: "Ежемесячный письменный отчёт о прогрессе" },
      ],
      methods: ["PROMPT", "Hanen", "Artikulyasiya gimnastikası"],
      duration: { az: "Adətən 3–6 ay", ru: "Обычно 3–6 месяцев" },
      results: [
        { az: "Səslərin düzgün tələffüzü", ru: "Правильное произношение звуков" },
        { az: "Daha zəngin söz ehtiyatı", ru: "Богаче словарный запас" },
        { az: "Sərbəst cümlə qurma", ru: "Свободное построение фраз" },
      ],
      faq: [
        {
          q: { az: "Uşaq neçə yaşında loqopedə getməlidir?", ru: "В каком возрасте идти к логопеду?" },
          a: {
            az: "3 yaşında hələ 2–3 sözlü cümlə qurmursa və ya 5 yaşında bir neçə səsi əvəz edirsə, yoxlatmaq yaxşıdır.",
            ru: "Если в 3 года ребёнок не строит фразы из 2–3 слов или в 5 лет заменяет несколько звуков — стоит провериться.",
          },
        },
        {
          q: { az: "Evdə nə edə bilərəm?", ru: "Что делать дома?" },
          a: {
            az: "Hər seansdan sonra 10 dəqiqəlik ev oyunu veririk. Valideyn onu uşaqla birlikdə oynayır.",
            ru: "После каждого занятия даём 10-минутную домашнюю игру, в которую родитель играет вместе с ребёнком.",
          },
        },
      ],
    },
  },
  {
    slug: "emosiya",
    emoji: "🌳",
    tone: "grape",
    ages: "3–7",
    price: 35,
    priceUnit: { az: "seans", ru: "сеанс" },
    image: "/img/hero-valideyn.jpg",
    specialistSlugs: ["leyla"],
    kid: {
      place: { az: "Emosiyalar meşəsi", ru: "Лес эмоций" },
      tagline: { az: "Hisslərimizi tanıyaq!", ru: "Узнаём свои чувства!" },
      story: {
        az: "Meşədə sevinc quşu, kədər buludu və hirsli ayı yaşayır. Onlarla tanış oluruq və hər birinə nə lazım olduğunu öyrənirik.",
        ru: "В лесу живут птичка Радость, тучка Грусть и сердитый Медведь. Знакомимся с ними и узнаём, что нужно каждому.",
      },
      activities: [
        { emoji: "🎭", text: { az: "Maskalarla hiss oyunu", ru: "Игра с масками чувств" } },
        { emoji: "🫧", text: { az: "Sakitləşdirən qabarcıq nəfəsi", ru: "Успокаивающее дыхание пузырями" } },
        { emoji: "🧸", text: { az: "Oyuncaqlarla səhnəcik", ru: "Сценки с игрушками" } },
        { emoji: "🎨", text: { az: "Hissin rəngini çəkirik", ru: "Рисуем цвет чувства" } },
      ],
    },
    parent: {
      name: { az: "Emosional inkişaf", ru: "Эмоциональное развитие" },
      short: {
        az: "Qorxu, hirs, utancaqlıq və uyğunlaşma çətinlikləri üçün uşaq psixoloqu ilə fərdi və qrup seansları.",
        ru: "Индивидуальные и групповые занятия с детским психологом при страхах, гневе, застенчивости и трудностях адаптации.",
      },
      how: {
        az: "Psixoloq ilk görüşdə valideyndən uşağın gündəlik həyatını soruşur, sonra uşaqla oyun terapiyası otağında tanış olur. Səbəb aydınlaşanda məqsədlər birlikdə qoyulur.",
        ru: "На первой встрече психолог расспрашивает родителя о повседневной жизни ребёнка, затем знакомится с ребёнком в комнате игровой терапии. Когда причина ясна, цели ставятся вместе.",
      },
      steps: [
        { az: "Valideynlə tanışlıq söhbəti (20 dəq)", ru: "Знакомство с родителем (20 мин)" },
        { az: "Uşaqla oyun içində müşahidə", ru: "Наблюдение за ребёнком в игре" },
        { az: "Həftədə 1 fərdi seans (45 dəq)", ru: "1 индивидуальное занятие в неделю (45 мин)" },
        { az: "Ayda 1 valideyn konsultasiyası", ru: "1 консультация для родителей в месяц" },
      ],
      methods: ["Oyun terapiyası", "ABA", "Art-terapiya"],
      duration: { az: "Adətən 2–4 ay", ru: "Обычно 2–4 месяца" },
      results: [
        { az: "Hisslərini sözlə ifadə edir", ru: "Выражает чувства словами" },
        { az: "Qəzəb tutmaları azalır", ru: "Меньше вспышек гнева" },
        { az: "Yeni mühitə rahat uyğunlaşır", ru: "Легче адаптируется к новому" },
      ],
      faq: [
        {
          q: { az: "Seansda valideyn otaqda olur?", ru: "Родитель присутствует на занятии?" },
          a: {
            az: "İlk seansda bəli. Sonra uşaq hazır olanda valideyn qonşu otaqdan kamera ilə izləyə bilər.",
            ru: "На первом занятии — да. Потом, когда ребёнок готов, родитель может наблюдать через камеру из соседней комнаты.",
          },
        },
      ],
    },
  },
  {
    slug: "dostluq",
    emoji: "🌉",
    tone: "terra",
    ages: "4–8",
    price: 180,
    priceUnit: { az: "ay", ru: "месяц" },
    image: "/img/workshop.jpg",
    specialistSlugs: ["nigar"],
    kid: {
      place: { az: "Dostluq körpüsü", ru: "Мост дружбы" },
      tagline: { az: "Birlikdə paylaşaq və oynayaq!", ru: "Делимся и играем вместе!" },
      story: {
        az: "Körpünün o biri tayında yeni dostlar gözləyir. Növbə gözləməyi, «gəl birlikdə oynayaq» deməyi və komanda olmağı öyrənirik.",
        ru: "На другой стороне моста ждут новые друзья. Учимся ждать очереди, говорить «давай играть вместе» и быть командой.",
      },
      activities: [
        { emoji: "🧩", text: { az: "Komanda tapmacası", ru: "Командный пазл" } },
        { emoji: "🎲", text: { az: "Növbəli stolüstü oyunlar", ru: "Настольные игры по очереди" } },
        { emoji: "🤝", text: { az: "Dostluq rolu oyunları", ru: "Ролевые игры о дружбе" } },
        { emoji: "🏕️", text: { az: "Kiçik ekspedisiya", ru: "Маленькая экспедиция" } },
      ],
    },
    parent: {
      name: { az: "Sosial bacarıqlar", ru: "Социальные навыки" },
      short: {
        az: "4–6 uşaqlıq qruplarda ünsiyyət, növbə gözləmə və münaqişəni həll etmə. Həftədə 2 dəfə.",
        ru: "Общение, умение ждать очереди и решать конфликты в группах по 4–6 детей. 2 раза в неделю.",
      },
      how: {
        az: "Uşaq əvvəl fərdi görüşdə qiymətləndirilir və yaşına, xarakterinə uyğun qrupa yerləşdirilir. Hər qrup məşğələsinin sonunda valideynə 5 dəqiqəlik qısa rəy verilir.",
        ru: "Сначала ребёнка оценивают на индивидуальной встрече и подбирают группу по возрасту и характеру. После каждого группового занятия родитель получает короткий 5-минутный отзыв.",
      },
      steps: [
        { az: "Fərdi qiymətləndirmə görüşü", ru: "Индивидуальная оценочная встреча" },
        { az: "Uyğun qrupa yerləşdirmə (4–6 uşaq)", ru: "Подбор группы (4–6 детей)" },
        { az: "Həftədə 2 qrup məşğələsi (60 dəq)", ru: "2 групповых занятия в неделю (60 мин)" },
        { az: "Hər məşğələdən sonra qısa rəy", ru: "Короткий отзыв после каждого занятия" },
      ],
      methods: ["Social Thinking", "DIR/Floortime", "Rol oyunları"],
      duration: { az: "Minimum 3 ay", ru: "Минимум 3 месяца" },
      results: [
        { az: "Həmyaşıdları ilə rahat ünsiyyət", ru: "Свободное общение со сверстниками" },
        { az: "Növbə gözləmə və paylaşma", ru: "Умение ждать и делиться" },
        { az: "Münaqişəni sözlə həll etmə", ru: "Решение конфликтов словами" },
      ],
      faq: [
        {
          q: { az: "Qrupda neçə uşaq olur?", ru: "Сколько детей в группе?" },
          a: {
            az: "4–6 uşaq və 2 mütəxəssis. Hər uşağa diqqət yetirmək üçün qrupu böyütmürük.",
            ru: "4–6 детей и 2 специалиста. Мы не увеличиваем группы, чтобы уделять внимание каждому.",
          },
        },
      ],
    },
  },
  {
    slug: "herekat",
    emoji: "⛰️",
    tone: "moss",
    ages: "2–6",
    price: 35,
    priceUnit: { az: "seans", ru: "сеанс" },
    image: "/img/sensory-room.jpg",
    specialistSlugs: ["reshad"],
    kid: {
      place: { az: "Hərəkət dağı", ru: "Гора движения" },
      tagline: { az: "Bədənimizi kəşf edək!", ru: "Открываем своё тело!" },
      story: {
        az: "Dağa dırmaşırıq, körpüdən keçirik, yumşaq toplarda üzürük. Hər zirvədə bir bayraq bizi gözləyir!",
        ru: "Лезем на гору, идём по мостику, плаваем в мягких шариках. На каждой вершине нас ждёт флажок!",
      },
      activities: [
        { emoji: "🧗", text: { az: "Taxta dağa dırmaşma", ru: "Лазаем на деревянную гору" } },
        { emoji: "⚽", text: { az: "Top hovuzunda üzmə", ru: "Плаваем в сухом бассейне" } },
        { emoji: "🌀", text: { az: "Yelləncək və tarazlıq", ru: "Качели и равновесие" } },
        { emoji: "🖐️", text: { az: "Qum və su ilə toxunma oyunu", ru: "Игры с песком и водой" } },
      ],
    },
    parent: {
      name: { az: "Sensor-motor inkişaf", ru: "Сенсорно-моторное развитие" },
      short: {
        az: "Tarazlıq, koordinasiya, incə motorika və sensor həssaslıq üçün sensor otaqda erqoterapevtlə işləyirik.",
        ru: "Работа с эрготерапевтом в сенсорной комнате: равновесие, координация, мелкая моторика и сенсорная чувствительность.",
      },
      how: {
        az: "Erqoterapevt uşağın hərəkətinə, səsə, toxunmaya və işığa reaksiyasına baxır. Ev üçün də sadə «sensor pəhriz» tövsiyələri verilir.",
        ru: "Эрготерапевт оценивает движения ребёнка, его реакцию на звук, прикосновения и свет. Для дома даются простые рекомендации «сенсорной диеты».",
      },
      steps: [
        { az: "Sensor profilin qiymətləndirilməsi", ru: "Оценка сенсорного профиля" },
        { az: "Fərdi hərəkət proqramı", ru: "Индивидуальная программа движения" },
        { az: "Həftədə 2 seans (40 dəq)", ru: "2 занятия в неделю (40 мин)" },
        { az: "Ev üçün sensor pəhriz planı", ru: "План сенсорной диеты для дома" },
      ],
      methods: ["Sensor inteqrasiya (Ayres)", "Erqoterapiya", "Montessori materialları"],
      duration: { az: "Adətən 3–6 ay", ru: "Обычно 3–6 месяцев" },
      results: [
        { az: "Daha yaxşı tarazlıq və koordinasiya", ru: "Лучше равновесие и координация" },
        { az: "Qələm tutmaq, düymə bağlamaq", ru: "Держит карандаш, застёгивает пуговицы" },
        { az: "Səs və toxunmaya sakit reaksiya", ru: "Спокойная реакция на звуки и касания" },
      ],
      faq: [
        {
          q: { az: "Sensor otaq təhlükəsizdirmi?", ru: "Безопасна ли сенсорная комната?" },
          a: {
            az: "Bütün avadanlıq sertifikatlıdır, döşəmə yumşaqdır və uşaq heç vaxt tək qalmır.",
            ru: "Всё оборудование сертифицировано, пол мягкий, и ребёнок никогда не остаётся один.",
          },
        },
      ],
    },
  },
];
