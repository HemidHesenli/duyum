export type Lang = "az" | "ru";
export type Mode = "kid" | "parent";

/** İki dildə mətn */
export type L = { az: string; ru: string };

export type Faq = { q: L; a: L };

export type Service = {
  slug: string;
  emoji: string;
  /** Kartın vurğu rəngi (Tailwind sinfi üçün açar) */
  tone: "sun" | "grape" | "terra" | "moss";
  ages: string;
  price: number;
  priceUnit: L;
  image: string;
  specialistSlugs: string[];
  kid: {
    place: L;
    tagline: L;
    story: L;
    activities: { emoji: string; text: L }[];
  };
  parent: {
    name: L;
    short: L;
    how: L;
    steps: L[];
    methods: string[];
    duration: L;
    results: L[];
    faq: Faq[];
  };
};

export type Specialist = {
  slug: string;
  name: string;
  photo: string;
  role: L;
  years: number;
  education: L[];
  certificates: string[];
  bio: L;
  approach: L;
  serviceSlugs: string[];
  days: L;
  languages: L;
};

export type Testimonial = {
  name: string;
  childAge: number;
  rating: number;
  text: L;
  serviceSlug: string;
};

export type Room = {
  slug: string;
  image: string;
  emoji: string;
  area: number;
  kid: { name: L; text: L };
  parent: { name: L; text: L; features: L[] };
};

export type SiteInfo = {
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  instagram: string;
  email: string;
  address: L;
  hours: L;
  license: L;
  stats: { value: string; label: L }[];
};
