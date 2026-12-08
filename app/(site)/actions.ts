"use server";

import { publicClient } from "@/lib/supabase/public";

/**
 * Ziyarətçi formaları. Məlumat serverdə yoxlanılır, sonra publishable açarla yazılır.
 * Baza tərəfində RLS yalnız "insert"-ə icazə verir: ziyarətçi heç nəyi oxuya və ya dəyişə bilməz.
 */

type Result = { ok: true } | { ok: false; error: string };

const SERVICES = ["nitq", "emosiya", "dostluq", "herekat"] as const;
const AGE_GROUPS = ["2-3", "3-4", "4-5", "5-7"] as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const lang = (v: unknown) => (v === "ru" ? "ru" : "az");

export async function submitBooking(input: {
  parentName: string;
  phone: string;
  childName: string;
  childAge: string;
  service: string;
  specialist: string;
  date: string;
  slot: string;
  note: string;
  source: string;
  testId: string;
  lang: string;
}): Promise<Result> {
  const parentName = clean(input.parentName, 80);
  const phone = clean(input.phone, 20);
  const childAge = Number(input.childAge);
  const date = clean(input.date, 10);
  const slot = clean(input.slot, 5);

  if (parentName.length < 2) return { ok: false, error: "name" };
  if (phone.replace(/\D/g, "").length < 12 || !/^\+?[0-9 ()-]{9,20}$/.test(phone)) return { ok: false, error: "phone" };
  if (!Number.isInteger(childAge) || childAge < 1 || childAge > 12) return { ok: false, error: "age" };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^[0-2]\d:[0-5]\d$/.test(slot)) return { ok: false, error: "when" };

  const service = (SERVICES as readonly string[]).includes(input.service) ? input.service : null;
  const testId = UUID.test(input.testId) ? input.testId : null;

  const { error } = await publicClient()
    .from("bookings")
    .insert({
      parent_name: parentName,
      phone,
      child_name: clean(input.childName, 60) || null,
      child_age: childAge,
      service_slug: service,
      specialist_slug: clean(input.specialist, 40) || null,
      visit_date: date,
      visit_time: slot,
      note: clean(input.note, 1000) || null,
      source: input.source === "test" ? "test" : "site",
      test_result_id: testId,
      lang: lang(input.lang),
    });
  if (error) {
    console.error("booking insert", error.message);
    return { ok: false, error: "server" };
  }
  return { ok: true };
}

export async function submitMessage(input: { name: string; contact: string; message: string; lang: string }): Promise<Result> {
  const name = clean(input.name, 80);
  const contact = clean(input.contact, 120);
  const message = clean(input.message, 2000);
  if (name.length < 2 || contact.length < 5 || message.length < 5) return { ok: false, error: "fields" };
  const { error } = await publicClient().from("messages").insert({ name, contact, message, lang: lang(input.lang) });
  if (error) {
    console.error("message insert", error.message);
    return { ok: false, error: "server" };
  }
  return { ok: true };
}

/** Test nəticəsini saxlayır və id qaytarır (qəbul formasında bağlamaq üçün) */
export async function saveTestResult(input: {
  ageGroup: string;
  answers: boolean[];
  weakestArea: string | null;
  allGood: boolean;
  lang: string;
}): Promise<{ ok: true; id: string } | { ok: false }> {
  if (!(AGE_GROUPS as readonly string[]).includes(input.ageGroup)) return { ok: false };
  if (!Array.isArray(input.answers) || input.answers.length !== 8 || !input.answers.every((a) => typeof a === "boolean")) return { ok: false };
  const weakest = input.weakestArea && (SERVICES as readonly string[]).includes(input.weakestArea) ? input.weakestArea : null;
  const id = crypto.randomUUID();
  const { error } = await publicClient().from("test_results").insert({
    id,
    age_group: input.ageGroup,
    answers: input.answers,
    weakest_area: input.allGood ? null : weakest,
    all_good: Boolean(input.allGood),
    lang: lang(input.lang),
  });
  if (error) {
    console.error("test insert", error.message);
    return { ok: false };
  }
  return { ok: true, id };
}
