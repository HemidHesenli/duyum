import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin-auth";
import { bookingStatuses, fmtDateTime, fmtDay, serviceEmoji, serviceName } from "@/lib/admin-format";
import { ConfirmDelete, StatusSelect } from "@/components/admin/controls";
import { Card, Empty, PageHead } from "@/components/admin/page-head";
import { deleteBooking, setBookingStatus } from "../../actions";

export const metadata: Metadata = { title: "Qəbul sorğuları" };

const filters = [{ value: "all", label: "Hamısı" }, ...bookingStatuses];

export default async function BookingsPage({ searchParams }: PageProps<"/admin/qebul">) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const status = typeof sp.status === "string" && bookingStatuses.some((s) => s.value === sp.status) ? sp.status : "all";
  let q = supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(200);
  if (status !== "all") q = q.eq("status", status);
  const [{ data }, { data: specs }] = await Promise.all([q, supabase.from("specialists").select("slug, name")]);
  const specName = (slug: string | null) => specs?.find((s) => s.slug === slug)?.name ?? "Fərqi yoxdur";

  return (
    <>
      <PageHead title="Qəbul sorğuları" sub="Valideynlərin saytdan göndərdiyi görüş sorğuları. Zəng edəndən sonra statusu dəyişin." />
      <div className="mb-5 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Link
            key={f.value}
            href={f.value === "all" ? "/admin/qebul" : `/admin/qebul?status=${f.value}`}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${status === f.value ? "bg-olive text-cream" : "bg-paper text-olive/70 hover:bg-cream"}`}
          >
            {f.label}
          </Link>
        ))}
      </div>

      {!data?.length ? (
        <Empty text="Bu siyahıda sorğu yoxdur." />
      ) : (
        <div className="space-y-3">
          {data.map((b) => (
            <Card key={b.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream text-2xl" aria-hidden>{serviceEmoji(b.service_slug)}</span>
                  <div>
                    <p className="text-lg font-bold">{b.parent_name}</p>
                    <a href={`tel:${b.phone.replace(/[^\d+]/g, "")}`} className="text-sm font-bold text-grape hover:underline">{b.phone}</a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusSelect value={b.status} options={bookingStatuses} action={setBookingStatus.bind(null, b.id)} />
                  <ConfirmDelete action={deleteBooking.bind(null, b.id)} />
                </div>
              </div>
              <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <Info k="Görüş" v={`${fmtDay(b.visit_date)} · ${b.visit_time}`} />
                <Info k="Xidmət" v={serviceName(b.service_slug)} />
                <Info k="Mütəxəssis" v={specName(b.specialist_slug)} />
                <Info k="Uşaq" v={`${b.child_name || "Adı yazılmayıb"} · ${b.child_age} yaş`} />
              </dl>
              {b.note && <p className="mt-3 rounded-2xl bg-cream p-3 text-sm text-olive/80">💬 {b.note}</p>}
              <p className="mt-3 flex flex-wrap gap-x-4 text-xs text-olive/50">
                <span>Göndərilib: {fmtDateTime(b.created_at)}</span>
                <span>Dil: {b.lang.toUpperCase()}</span>
                {b.source === "test" && (
                  <Link href={b.test_result_id ? `/admin/testler#${b.test_result_id}` : "/admin/testler"} className="font-bold text-grape hover:underline">
                    📝 Testdən gəlib
                  </Link>
                )}
              </p>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

function Info({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-xs text-olive/50">{k}</dt>
      <dd className="font-bold text-olive/90">{v}</dd>
    </div>
  );
}
