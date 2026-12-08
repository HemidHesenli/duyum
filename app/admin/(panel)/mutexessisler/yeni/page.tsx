import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin-auth";
import { SpecialistForm } from "@/components/admin/specialist-form";
import { PageHead } from "@/components/admin/page-head";

export const metadata: Metadata = { title: "Yeni mütəxəssis" };

export default async function NewSpecialist() {
  await requireAdmin();
  return (
    <>
      <PageHead title="Yeni mütəxəssis" sub="RU sahələri boş qalsa, AZ mətni göstərilir." />
      <SpecialistForm />
    </>
  );
}
