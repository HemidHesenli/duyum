"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import { saveSpecialist, type SpecialistFormState } from "@/app/admin/actions";
import type { SpecialistDb } from "@/lib/database.types";
import { browserClient } from "@/lib/supabase/browser";

const SERVICES = [
  { slug: "nitq", label: "🗣️ Nitq" },
  { slug: "emosiya", label: "💛 Emosiyalar" },
  { slug: "dostluq", label: "🤝 Ünsiyyət" },
  { slug: "herekat", label: "🤸 Hərəkət" },
];

type Pair = { az?: string; ru?: string };

/** Bazadakı sətri forma sahələrinə çevirir */
function toFields(s?: SpecialistDb): Record<string, string> {
  if (!s) return { is_active: "on", sort: "10" };
  const p = (v: unknown) => (v ?? {}) as Pair;
  const out: Record<string, string> = {
    id: s.id,
    name: s.name,
    slug: s.slug,
    photo: s.photo,
    years: String(s.years),
    sort: String(s.sort),
    certificates: s.certificates.join("\n"),
    education: (Array.isArray(s.education) ? (s.education as Pair[]) : []).map((e) => (e.ru && e.ru !== e.az ? `${e.az} | ${e.ru}` : e.az ?? "")).join("\n"),
    is_active: s.is_active ? "on" : "",
  };
  for (const k of ["role", "bio", "approach", "days", "languages"] as const) {
    out[`${k}_az`] = p(s[k]).az ?? "";
    out[`${k}_ru`] = p(s[k]).ru ?? "";
  }
  return out;
}

const input = "w-full rounded-2xl border-2 border-olive/10 bg-cream px-4 py-2.5 outline-none transition focus:border-grape focus:bg-paper";
type FieldProps = { f: Record<string, string>; name: string; label: string; rows?: number; required?: boolean };

function Text({ f, name, label, rows, required }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold">
        {label}
        {required && <span className="text-terra"> *</span>}
      </span>
      {rows ? (
        <textarea name={name} rows={rows} defaultValue={f[name] ?? ""} className={input} required={required} />
      ) : (
        <input name={name} defaultValue={f[name] ?? ""} className={input} required={required} />
      )}
    </label>
  );
}

function PairField({ f, name, label, rows, required }: FieldProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Text f={f} name={`${name}_az`} label={`${label} (AZ)`} rows={rows} required={required} />
      <Text f={f} name={`${name}_ru`} label={`${label} (RU)`} rows={rows} />
    </div>
  );
}

export function SpecialistForm({ initial }: { initial?: SpecialistDb }) {
  const [state, action, pending] = useActionState<SpecialistFormState, FormData>(saveSpecialist, {});
  const f = state.fields ?? toFields(initial);
  const [photo, setPhoto] = useState(f.photo || "/img/specialist-female.jpg");
  const [upload, setUpload] = useState<{ busy: boolean; error?: string }>({ busy: false });
  const services = state.fields ? (state.fields.services ?? "").split(",") : (initial?.service_slugs ?? []);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return setUpload({ busy: false, error: "Yalnız JPG, PNG və ya WEBP." });
    if (file.size > 3 * 1024 * 1024) return setUpload({ busy: false, error: "Şəkil 3 MB-dan böyük olmasın." });
    setUpload({ busy: true });
    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const supabase = browserClient();
    const { error } = await supabase.storage.from("specialists").upload(path, file, { contentType: file.type, upsert: false });
    if (error) return setUpload({ busy: false, error: "Yükləmək alınmadı. Yenidən daxil olub yoxlayın." });
    setPhoto(supabase.storage.from("specialists").getPublicUrl(path).data.publicUrl);
    setUpload({ busy: false });
  }

  const box = "rounded-3xl bg-paper p-5 shadow-soft ring-1 ring-olive/5 sm:p-6";

  return (
    <form action={action} className="grid max-w-5xl gap-5" key={initial?.id ?? "new"}>
      {f.id && <input type="hidden" name="id" value={f.id} />}
      <input type="hidden" name="photo" value={photo} />

      <section className={`${box} grid gap-5 sm:grid-cols-[10rem_1fr]`}>
        <div>
          <Image src={photo} alt="Foto" width={160} height={160} unoptimized className="h-40 w-40 rounded-3xl object-cover ring-1 ring-olive/10" />
          <label className="mt-3 block cursor-pointer rounded-full bg-cream px-4 py-2 text-center text-sm font-bold hover:bg-sand">
            {upload.busy ? "Yüklənir…" : "📷 Foto seç"}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onFile} className="sr-only" disabled={upload.busy} />
          </label>
          {upload.error && <p className="mt-2 text-xs text-terra-dark">{upload.error}</p>}
        </div>
        <div className="grid content-start gap-3">
          <Text f={f} name="name" label="Ad, soyad" required />
          <PairField f={f} name="role" label="Vəzifə" required />
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">Təcrübə (il)</span>
              <input name="years" type="number" min={0} max={60} defaultValue={f.years ?? "0"} className={input} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">Sıra</span>
              <input name="sort" type="number" min={0} max={999} defaultValue={f.sort ?? "10"} className={input} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold">Link adı</span>
              <input name="slug" defaultValue={f.slug ?? ""} placeholder="avtomatik" className={input} />
            </label>
          </div>
        </div>
      </section>

      <section className={`${box} grid gap-4`}>
        <h2 className="text-xl">Haqqında</h2>
        <PairField f={f} name="bio" label="Qısa tanıtım" rows={3} />
        <PairField f={f} name="approach" label="Yanaşması" rows={3} />
      </section>

      <section className={`${box} grid gap-4`}>
        <h2 className="text-xl">Xidmətlər və cədvəl</h2>
        <fieldset>
          <legend className="mb-2 text-sm font-bold">Hansı xidmətlərdə işləyir</legend>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <label key={s.slug} className="flex cursor-pointer items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm has-checked:bg-grape has-checked:text-white">
                <input type="checkbox" name="services" value={s.slug} defaultChecked={services.includes(s.slug)} className="sr-only" />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>
        <PairField f={f} name="days" label="İş günləri və saatı" />
        <PairField f={f} name="languages" label="Dillər" />
      </section>

      <section className={`${box} grid gap-4 sm:grid-cols-2`}>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">Təhsil</span>
          <span className="mb-1.5 block text-xs text-olive/50">Hər sətir bir təhsil. RU üçün: «AZ mətn | RU mətn»</span>
          <textarea name="education" rows={4} defaultValue={f.education ?? ""} className={input} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold">Sertifikatlar</span>
          <span className="mb-1.5 block text-xs text-olive/50">Hər sətir bir sertifikat</span>
          <textarea name="certificates" rows={4} defaultValue={f.certificates ?? ""} className={input} />
        </label>
      </section>

      <div className="sticky bottom-3 flex flex-wrap items-center gap-3 rounded-3xl bg-paper/95 p-4 shadow-lift backdrop-blur">
        <label className="flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" name="is_active" defaultChecked={f.is_active === "on"} className="h-5 w-5 accent-[#6B4FA0]" />
          Saytda göstər
        </label>
        {state.error && <p role="alert" className="text-sm font-bold text-terra-dark">{state.error}</p>}
        <div className="ml-auto flex gap-2">
          <Link href="/admin/mutexessisler" className="rounded-full px-5 py-3 font-bold text-olive/70 hover:bg-cream">Ləğv et</Link>
          <button type="submit" disabled={pending || upload.busy} className="rounded-full bg-grape px-6 py-3 font-bold text-white shadow-soft hover:bg-grape-dark disabled:opacity-60">
            {pending ? "Saxlanılır…" : "Yadda saxla"}
          </button>
        </div>
      </div>
    </form>
  );
}
