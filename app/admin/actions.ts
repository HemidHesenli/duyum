"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { serverClient } from "@/lib/supabase/server";

/*
 * Bütün admin əməliyyatları: əvvəl serverdə admin + 2FA yoxlanılır (requireAdmin),
 * sonra bazada RLS (is_admin) eyni yoxlamanı bir daha edir.
 */

const BOOKING_STATUS = ["new", "called", "confirmed", "cancelled"] as const;
const MESSAGE_STATUS = ["new", "answered"] as const;
const SERVICES = ["nitq", "emosiya", "dostluq", "herekat"];

export async function signOutAction() {
  const supabase = await serverClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function setBookingStatus(id: string, status: string) {
  if (!(BOOKING_STATUS as readonly string[]).includes(status)) return;
  const { supabase } = await requireAdmin();
  await supabase.from("bookings").update({ status }).eq("id", id);
  revalidatePath("/admin", "layout");
}

export async function deleteBooking(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("bookings").delete().eq("id", id);
  revalidatePath("/admin", "layout");
}

export async function setMessageStatus(id: string, status: string) {
  if (!(MESSAGE_STATUS as readonly string[]).includes(status)) return;
  const { supabase } = await requireAdmin();
  await supabase.from("messages").update({ status }).eq("id", id);
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("messages").delete().eq("id", id);
  revalidatePath("/admin", "layout");
}

export async function deleteTestResult(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("test_results").delete().eq("id", id);
  revalidatePath("/admin", "layout");
}

/* ---------------- Mütəxəssislər ---------------- */

const STORAGE_PREFIX = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/specialists/`;

/** Anbardakı köhnə fotonu silir (yalnız bizim bucket-dəki fayllar) */
async function removePhoto(supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"], url: string | null | undefined) {
  if (!url?.startsWith(STORAGE_PREFIX)) return;
  await supabase.storage.from("specialists").remove([decodeURIComponent(url.slice(STORAGE_PREFIX.length))]);
}

export type SpecialistFormState = { error?: string; fields?: Record<string, string> };

const str = (fd: FormData, k: string, max = 2000) => String(fd.get(k) ?? "").trim().slice(0, max);
const pair = (fd: FormData, k: string, max = 2000) => {
  const az = str(fd, `${k}_az`, max);
  return { az, ru: str(fd, `${k}_ru`, max) || az };
};
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/^dr\.?\s+/, "")
    .replace(/ə/g, "e").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ğ/g, "g").replace(/ş/g, "sh").replace(/ç/g, "ch")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

export async function saveSpecialist(_prev: SpecialistFormState, fd: FormData): Promise<SpecialistFormState> {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id", 40);
  const name = str(fd, "name", 80);
  const slug = slugify(str(fd, "slug", 40) || name);
  const years = Number(str(fd, "years", 3) || 0);
  const photo = str(fd, "photo", 500) || "/img/specialist-female.jpg";

  const fields = Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;
  fields.services = fd.getAll("services").map(String).join(",");
  fields.is_active = fd.get("is_active") === "on" ? "on" : "";
  if (name.length < 2) return { error: "Ad ən azı 2 hərf olmalıdır.", fields };
  if (slug.length < 2) return { error: "Link adı (slug) düzgün deyil.", fields };
  if (!Number.isInteger(years) || years < 0 || years > 60) return { error: "Təcrübə 0–60 il arası olmalıdır.", fields };
  if (!pair(fd, "role").az) return { error: "Vəzifəni yazın.", fields };
  if (!photo.startsWith("/img/") && !photo.startsWith(STORAGE_PREFIX)) {
    return { error: "Foto ünvanı qəbul edilmədi.", fields };
  }

  const education = str(fd, "education", 3000)
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [az, ru] = l.split("|").map((x) => x.trim());
      return { az, ru: ru || az };
    });

  const row = {
    slug,
    name,
    photo,
    role: pair(fd, "role", 120),
    years,
    education,
    certificates: str(fd, "certificates", 2000).split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 12),
    bio: pair(fd, "bio"),
    approach: pair(fd, "approach"),
    service_slugs: fd.getAll("services").map(String).filter((s) => SERVICES.includes(s)),
    days: pair(fd, "days", 120),
    languages: pair(fd, "languages", 120),
    sort: Number(str(fd, "sort", 4) || 0) || 0,
    is_active: fd.get("is_active") === "on",
  };

  const old = id ? (await supabase.from("specialists").select("photo").eq("id", id).maybeSingle()).data : null;
  const q = id ? supabase.from("specialists").update(row).eq("id", id) : supabase.from("specialists").insert(row);
  const { error } = await q;
  if (!error && old && old.photo !== photo) await removePhoto(supabase, old.photo);
  if (error) {
    return { error: error.code === "23505" ? "Bu link adı (slug) artıq var, başqasını yazın." : "Yadda saxlamaq alınmadı.", fields };
  }
  revalidatePath("/", "layout");
  redirect("/admin/mutexessisler?saxlandi=1");
}

export async function toggleSpecialist(id: string, active: boolean) {
  const { supabase } = await requireAdmin();
  await supabase.from("specialists").update({ is_active: active }).eq("id", id);
  revalidatePath("/", "layout");
}

export async function deleteSpecialist(id: string) {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("specialists").delete().eq("id", id).select("photo").maybeSingle();
  await removePhoto(supabase, data?.photo);
  revalidatePath("/", "layout");
}
