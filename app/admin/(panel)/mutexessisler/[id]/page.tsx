import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { SpecialistForm } from "@/components/admin/specialist-form";
import { PageHead } from "@/components/admin/page-head";

export const metadata: Metadata = { title: "Redaktə" };

export default async function EditSpecialist({ params }: PageProps<"/admin/mutexessisler/[id]">) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from("specialists").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <PageHead title={data.name} sub="Dəyişikliklər «Yadda saxla»dan sonra saytda görünür." />
      <SpecialistForm initial={data} />
    </>
  );
}
