import type { L } from "../types";

/** "Kim belə deyir?" — səsi eşit, heyvanı tap */
export type SoundRound = { sound: L; speak: string; answer: string; options: { emoji: string; name: L }[] };

const animals = {
  cat: { emoji: "🐱", name: { az: "Pişik", ru: "Кошка" } },
  dog: { emoji: "🐶", name: { az: "İt", ru: "Собака" } },
  cow: { emoji: "🐮", name: { az: "İnək", ru: "Корова" } },
  duck: { emoji: "🦆", name: { az: "Ördək", ru: "Утка" } },
  frog: { emoji: "🐸", name: { az: "Qurbağa", ru: "Лягушка" } },
  sheep: { emoji: "🐑", name: { az: "Qoyun", ru: "Овца" } },
  owl: { emoji: "🦉", name: { az: "Bayquş", ru: "Сова" } },
  rooster: { emoji: "🐓", name: { az: "Xoruz", ru: "Петух" } },
};

export const soundRounds: SoundRound[] = [
  { sound: { az: "Miyav-miyav!", ru: "Мяу-мяу!" }, speak: "Meow meow", answer: "🐱", options: [animals.dog, animals.cat, animals.cow, animals.duck] },
  { sound: { az: "Hav-hav!", ru: "Гав-гав!" }, speak: "Woof woof", answer: "🐶", options: [animals.sheep, animals.frog, animals.dog, animals.owl] },
  { sound: { az: "Qu-qu-lu-qu!", ru: "Ку-ка-ре-ку!" }, speak: "Cock-a-doodle-doo", answer: "🐓", options: [animals.rooster, animals.duck, animals.cat, animals.cow] },
  { sound: { az: "Mö-ö-ö!", ru: "Му-у-у!" }, speak: "Moooo", answer: "🐮", options: [animals.owl, animals.cow, animals.sheep, animals.dog] },
  { sound: { az: "Vak-vak!", ru: "Ква-ква!" }, speak: "Ribbit ribbit", answer: "🐸", options: [animals.duck, animals.cat, animals.frog, animals.rooster] },
];

/** "Bu üz nə hiss edir?" — kiçik hekayə, hissi tap */
export type FeelRound = { story: L; hero: string; answer: string };

export const feelings = [
  { emoji: "😄", name: { az: "Sevinc", ru: "Радость" } },
  { emoji: "😢", name: { az: "Kədər", ru: "Грусть" } },
  { emoji: "😠", name: { az: "Hirs", ru: "Злость" } },
  { emoji: "😨", name: { az: "Qorxu", ru: "Страх" } },
  { emoji: "😲", name: { az: "Təəccüb", ru: "Удивление" } },
];

export const feelRounds: FeelRound[] = [
  { hero: "🐻", answer: "😢", story: { az: "Ayının dondurması yerə düşdü.", ru: "У медвежонка упало мороженое." } },
  { hero: "🐰", answer: "😄", story: { az: "Dovşana ad günündə yerkökü tortu gətirdilər.", ru: "Зайчику на день рождения принесли морковный торт." } },
  { hero: "🦊", answer: "😠", story: { az: "Kimsə tülkünün qum qalasını dağıtdı.", ru: "Кто-то сломал песочный замок лисёнка." } },
  { hero: "🦔", answer: "😨", story: { az: "Kirpi qaranlıqda qəribə səs eşitdi.", ru: "Ёжик услышал в темноте странный звук." } },
  { hero: "🐱", answer: "😲", story: { az: "Pişik qutunu açdı, içindən kəpənəklər uçdu!", ru: "Котёнок открыл коробку, а оттуда вылетели бабочки!" } },
];

export const STAMPS_FOR_BADGE = 5;

/** Valideyn testi: yaşa görə 8 sual (hə/yox). Yalnız istiqamət verir, diaqnoz deyil. */
export type DevQuestion = { area: "nitq" | "emosiya" | "dostluq" | "herekat"; text: L };
export type AgeGroup = { id: string; label: L; questions: DevQuestion[] };

export const devTest: AgeGroup[] = [
  {
    id: "2-3",
    label: { az: "2–3 yaş", ru: "2–3 года" },
    questions: [
      { area: "nitq", text: { az: "50-dən çox söz işlədir?", ru: "Использует больше 50 слов?" } },
      { area: "nitq", text: { az: "İki sözü birləşdirir («ana, su»)?", ru: "Соединяет два слова («мама, вода»)?" } },
      { area: "emosiya", text: { az: "Sevinəndə və ya kədərlənəndə sizə baxıb paylaşır?", ru: "Делится радостью или грустью, глядя на вас?" } },
      { area: "emosiya", text: { az: "Ayrılıqdan sonra 10 dəqiqədə sakitləşir?", ru: "Успокаивается в течение 10 минут после расставания?" } },
      { area: "dostluq", text: { az: "Başqa uşaqlara maraq göstərir?", ru: "Проявляет интерес к другим детям?" } },
      { area: "dostluq", text: { az: "Adı çağırılanda dönüb baxır?", ru: "Оборачивается, когда зовут по имени?" } },
      { area: "herekat", text: { az: "Pilləkəni tutunaraq çıxır?", ru: "Поднимается по лестнице, держась за перила?" } },
      { area: "herekat", text: { az: "Qaşığı özü tutub yeyir?", ru: "Сам держит ложку и ест?" } },
    ],
  },
  {
    id: "3-4",
    label: { az: "3–4 yaş", ru: "3–4 года" },
    questions: [
      { area: "nitq", text: { az: "3–4 sözlü cümlə qurur?", ru: "Строит фразы из 3–4 слов?" } },
      { area: "nitq", text: { az: "Yad adam onun nitqinin çoxunu başa düşür?", ru: "Посторонние понимают большую часть его речи?" } },
      { area: "emosiya", text: { az: "Hisslərini sözlə deyir («qorxdum», «sevindim»)?", ru: "Называет чувства словами («испугался», «рад»)?" } },
      { area: "emosiya", text: { az: "Hirs tutmaları qısa və seyrəkdir?", ru: "Вспышки гнева короткие и редкие?" } },
      { area: "dostluq", text: { az: "Başqa uşaqla birlikdə oynayır?", ru: "Играет вместе с другим ребёнком?" } },
      { area: "dostluq", text: { az: "Növbəsini bir az gözləyə bilir?", ru: "Может немного подождать своей очереди?" } },
      { area: "herekat", text: { az: "Bir ayaq üstə bir neçə saniyə durur?", ru: "Стоит на одной ноге несколько секунд?" } },
      { area: "herekat", text: { az: "Dairə çəkə bilir?", ru: "Может нарисовать круг?" } },
    ],
  },
  {
    id: "4-5",
    label: { az: "4–5 yaş", ru: "4–5 лет" },
    questions: [
      { area: "nitq", text: { az: "Kiçik hekayəni ardıcıl danışır?", ru: "Последовательно рассказывает короткую историю?" } },
      { area: "nitq", text: { az: "Səslərin çoxunu düzgün deyir?", ru: "Правильно произносит большинство звуков?" } },
      { area: "emosiya", text: { az: "Başqasının kədərini görüb təsəlli verir?", ru: "Замечает чужую грусть и утешает?" } },
      { area: "emosiya", text: { az: "Yeni yerə bir neçə gündə alışır?", ru: "Привыкает к новому месту за несколько дней?" } },
      { area: "dostluq", text: { az: "Ən azı bir yaxın dostu var?", ru: "Есть хотя бы один близкий друг?" } },
      { area: "dostluq", text: { az: "Qaydalı oyunu qaydaya uyğun oynayır?", ru: "Играет в игру с правилами по правилам?" } },
      { area: "herekat", text: { az: "Topu tutub geri ata bilir?", ru: "Ловит и бросает мяч обратно?" } },
      { area: "herekat", text: { az: "Qayçı ilə xətt boyunca kəsir?", ru: "Режет ножницами по линии?" } },
    ],
  },
  {
    id: "5-7",
    label: { az: "5–7 yaş", ru: "5–7 лет" },
    questions: [
      { area: "nitq", text: { az: "Bütün səsləri, o cümlədən «r»-i düzgün deyir?", ru: "Правильно произносит все звуки, включая «р»?" } },
      { area: "nitq", text: { az: "«Niyə?» sualına məntiqli cavab verir?", ru: "Логично отвечает на вопрос «почему?»" } },
      { area: "emosiya", text: { az: "Uduzanda tez özünə gəlir?", ru: "Быстро приходит в себя после проигрыша?" } },
      { area: "emosiya", text: { az: "Qorxularını sizə danışır?", ru: "Рассказывает вам о своих страхах?" } },
      { area: "dostluq", text: { az: "Mübahisəni sözlə həll etməyə çalışır?", ru: "Пытается решить спор словами?" } },
      { area: "dostluq", text: { az: "Qrupda tapşırığı başqaları ilə bölüşür?", ru: "Делит задание с другими в группе?" } },
      { area: "herekat", text: { az: "Qələmi düzgün tutub hərf yazır?", ru: "Правильно держит карандаш и пишет буквы?" } },
      { area: "herekat", text: { az: "Bir ayaqla tullanır?", ru: "Прыгает на одной ноге?" } },
    ],
  },
];
