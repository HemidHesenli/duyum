import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin-auth";
import { fmtDateTime, messageStatuses } from "@/lib/admin-format";
import { ConfirmDelete, StatusSelect } from "@/components/admin/controls";
import { Card, Empty, PageHead } from "@/components/admin/page-head";
import { deleteMessage, setMessageStatus } from "../../actions";

export const metadata: Metadata = { title: "Mesajlar" };

export default async function MessagesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("messages").select("*").order("created_at", { ascending: false }).limit(200);
  return (
    <>
      <PageHead title="Mesajlar" sub="«Əlaqə» səhifəsindən gələn suallar." />
      {!data?.length ? (
        <Empty text="Hələ mesaj yoxdur." />
      ) : (
        <div className="space-y-3">
          {data.map((m) => {
            const isPhone = /^\+?[\d\s()-]{9,}$/.test(m.contact);
            const href = m.contact.includes("@") ? `mailto:${m.contact}` : isPhone ? `tel:${m.contact.replace(/[^\d+]/g, "")}` : null;
            return (
              <Card key={m.id} className={m.status === "new" ? "ring-2 ring-sun" : ""}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-bold">{m.name}</p>
                    {href ? (
                      <a href={href} className="text-sm font-bold text-grape hover:underline">{m.contact}</a>
                    ) : (
                      <p className="text-sm text-olive/70">{m.contact}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusSelect value={m.status} options={messageStatuses} action={setMessageStatus.bind(null, m.id)} />
                    <ConfirmDelete action={deleteMessage.bind(null, m.id)} />
                  </div>
                </div>
                <p className="mt-3 whitespace-pre-line rounded-2xl bg-cream p-4 text-sm leading-relaxed">{m.message}</p>
                <p className="mt-2 text-xs text-olive/50">{fmtDateTime(m.created_at)} · {m.lang.toUpperCase()}</p>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
