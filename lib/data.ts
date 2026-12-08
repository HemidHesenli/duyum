/**
 * Saytın bütün datası buradan alınır.
 * Mütəxəssislər Supabase-dən gəlir (admin paneldən idarə olunur).
 * Xidmətlər, rəylər, otaqlar və oyunlar kodda qalır (Həmidin qərarı).
 */
import type { SpecialistDb } from "./database.types";
import { devTest, feelRounds, feelings, soundRounds } from "./mock/games";
import { services } from "./mock/services";
import { rooms, site, testimonials } from "./mock/site";
import { publicClient } from "./supabase/public";
import type { L, Specialist } from "./types";

export async function getSite() {
  return site;
}

export async function getServices() {
  return services;
}

export async function getService(slug: string) {
  return services.find((s) => s.slug === slug) ?? null;
}

const asL = (v: unknown): L => {
  const o = (v ?? {}) as Partial<L>;
  return { az: o.az ?? "", ru: o.ru ?? o.az ?? "" };
};

export function toSpecialist(r: SpecialistDb): Specialist {
  return {
    slug: r.slug,
    name: r.name,
    photo: r.photo,
    role: asL(r.role),
    years: r.years,
    education: Array.isArray(r.education) ? r.education.map(asL) : [],
    certificates: r.certificates,
    bio: asL(r.bio),
    approach: asL(r.approach),
    serviceSlugs: r.service_slugs,
    days: asL(r.days),
    languages: asL(r.languages),
  };
}

export async function getSpecialists() {
  const { data, error } = await publicClient()
    .from("specialists")
    .select("*")
    .eq("is_active", true)
    .order("sort")
    .order("created_at");
  if (error) throw new Error(`Mütəxəssislər yüklənmədi: ${error.message}`);
  return data.map(toSpecialist);
}

export async function getSpecialist(slug: string) {
  const { data } = await publicClient().from("specialists").select("*").eq("slug", slug).eq("is_active", true).maybeSingle();
  return data ? toSpecialist(data) : null;
}

export async function getTestimonials() {
  return testimonials;
}

export async function getRooms() {
  return rooms;
}

export async function getGames() {
  return { soundRounds, feelRounds, feelings, devTest };
}
