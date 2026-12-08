import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin-auth";
import { areaNames, fmtDateTime } from "@/lib/admin-format";
import { devTest } from "@/lib/mock/games";
import { ConfirmDelete } from "@/components/admin/controls";
import { Card, Empty, PageHead } from "@/components/admin/page-head";
import { deleteTestResult } from "../../actions";

export const metadata: Metadata = { title: "Test nəticələri" };

export default async function TestsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("test_results").select("*").order("created_at", { ascending: false }).limit(200);

  return (
    <>
      <PageHead title="Test nəticələri" sub="Valideynlərin doldurduğu inkişaf testləri (anonim). Qəbula keçənlər «Qəbul sorğuları»nda «Testdən gəlib» işarəsi ilə görünür." />
      {!data?.length ? (
        <Empty text="Hələ test doldurulmayıb." />
      ) : (
        <div className="space-y-3">
          {data.map((t) => {
            const group = devTest.find((g) => g.id === t.age_group);
            const answers = Array.isArray(t.answers) ? (t.answers as boolean[]) : [];
            const byArea = Object.keys(areaNames).map((area) => {
              const idx = group?.questions.map((q, k) => (q.area === area ? k : -1)).filter((k) => k >= 0) ?? [];
              return { area, yes: idx.filter((k) => answers[k]).length, total: idx.length };
            });
            return (
              <Card key={t.id}>
                <div id={t.id} className="scroll-mt-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-bold">{t.age_group} yaş</p>
                      <p className="text-sm">
                        {t.all_good ? (
                          <span className="font-bold text-moss">✅ Hər sahə yaşa uyğundur</span>
                        ) : (
                          <span>Diqqət: <b className="text-terra-dark">{areaNames[t.weakest_area ?? ""] ?? "—"}</b></span>
                        )}
                      </p>
                    </div>
                    <ConfirmDelete action={deleteTestResult.bind(null, t.id)} />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {byArea.map((a) => (
                      <div key={a.area} className="rounded-2xl bg-cream p-3">
                        <p className="text-xs text-olive/60">{areaNames[a.area]}</p>
                        <p className="font-bold">{a.yes} / {a.total} «hə»</p>
                        <div className="mt-1.5 h-1.5 rounded-full bg-sand">
                          <div className="h-full rounded-full bg-grape" style={{ width: `${a.total ? (a.yes / a.total) * 100 : 0}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-olive/50">{fmtDateTime(t.created_at)} · {t.lang.toUpperCase()}</p>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
