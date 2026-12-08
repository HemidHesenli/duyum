import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin-auth";
import { fmtDateTime, fmtDay, serviceEmoji, serviceName } from "@/lib/admin-format";
import { Card, PageHead } from "@/components/admin/page-head";

export const metadata: Metadata = { title: "Ümumi baxış" };

export default async function AdminHome() {
  const { supabase } = await requireAdmin();
  const today = new Date().toISOString().slice(0, 10);
  const [newB, upcoming, newM, tests, latest] = await Promise.all([
    supabase.from("bookings").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("bookings").select("id", { count: "exact", head: true }).gte("visit_date", today).neq("status", "cancelled"),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("test_results").select("id", { count: "exact", head: true }),
    supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(5),
  ]);

  const stats = [
    { n: newB.count ?? 0, label: "Yeni qəbul sorğusu", href: "/admin/qebul", tone: "bg-sun-soft" },
    { n: upcoming.count ?? 0, label: "Qarşıdakı görüş", href: "/admin/qebul", tone: "bg-grape-soft" },
    { n: newM.count ?? 0, label: "Cavabsız mesaj", href: "/admin/mesajlar", tone: "bg-[#f7e4d6]" },
    { n: tests.count ?? 0, label: "Doldurulmuş test", href: "/admin/testler", tone: "bg-[#e6e9dc]" },
  ];

  return (
    <>
      <PageHead title="Salam! 👋" sub="Bu gün saytdan gələnlər bir baxışda." />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className={`rounded-3xl p-5 transition hover:-translate-y-0.5 ${s.tone}`}>
            <p className="font-display text-4xl font-bold text-grape">{s.n}</p>
            <p className="mt-1 text-sm font-bold text-olive/80">{s.label}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 mb-4 text-2xl">Son qəbul sorğuları</h2>
      {latest.data?.length ? (
        <div className="space-y-2">
          {latest.data.map((b) => (
            <Card key={b.id} className="flex flex-wrap items-center gap-x-6 gap-y-1 py-4">
              <span className="text-2xl" aria-hidden>{serviceEmoji(b.service_slug)}</span>
              <span className="font-bold">{b.parent_name}</span>
              <span className="text-sm text-olive/70">{serviceName(b.service_slug)}</span>
              <span className="text-sm text-olive/70">{fmtDay(b.visit_date)} · {b.visit_time}</span>
              <span className="ml-auto text-xs text-olive/50">{fmtDateTime(b.created_at)}</span>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-olive/60">Hələ sorğu yoxdur. Saytdakı «Qəbul» formasından gələnlər burada görünəcək.</Card>
      )}
    </>
  );
}
