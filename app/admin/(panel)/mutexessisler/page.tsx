import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin-auth";
import { serviceName } from "@/lib/admin-format";
import { ActiveToggle, ConfirmDelete } from "@/components/admin/controls";
import { Card, Empty, PageHead } from "@/components/admin/page-head";
import { deleteSpecialist, toggleSpecialist } from "../../actions";

export const metadata: Metadata = { title: "Mütəxəssislər" };

export default async function SpecialistsAdmin({ searchParams }: PageProps<"/admin/mutexessisler">) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const { data } = await supabase.from("specialists").select("*").order("sort").order("created_at");

  return (
    <>
      <PageHead title="Mütəxəssislər" sub="Saytdakı «Mütəxəssislər» səhifəsi buradan idarə olunur.">
        <Link href="/admin/mutexessisler/yeni" className="rounded-full bg-grape px-5 py-3 font-bold text-white shadow-soft hover:bg-grape-dark">
          + Yeni mütəxəssis
        </Link>
      </PageHead>
      {sp.saxlandi && <p role="status" className="mb-4 rounded-2xl bg-[#e6e9dc] px-4 py-3 text-sm font-bold text-moss">✅ Yadda saxlanıldı. Saytda artıq görünür.</p>}
      {!data?.length ? (
        <Empty text="Hələ mütəxəssis yoxdur." />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {data.map((s) => (
            <Card key={s.id} className="flex gap-4">
              <Image src={s.photo} alt="" width={96} height={96} className="h-24 w-24 shrink-0 rounded-2xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-bold">{s.name}</p>
                <p className="truncate text-sm text-olive/70">{(s.role as { az?: string }).az}</p>
                <p className="mt-1 text-xs text-olive/50">{s.service_slugs.map(serviceName).join(", ") || "Xidmət seçilməyib"} · {s.years} il</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <ActiveToggle active={s.is_active} action={toggleSpecialist.bind(null, s.id)} />
                  <Link href={`/admin/mutexessisler/${s.id}`} className="rounded-full bg-cream px-3 py-1.5 text-xs font-bold hover:bg-sand">Redaktə</Link>
                  <ConfirmDelete action={deleteSpecialist.bind(null, s.id)} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
