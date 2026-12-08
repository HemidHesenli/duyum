import type { Metadata } from "next";
import { ParentOnly } from "@/components/parent-only";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/services-view";
import { getService, getServices, getSpecialists } from "@/lib/data";

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/xidmetler/[slug]">): Promise<Metadata> {
  const s = await getService((await params).slug);
  return { title: s ? s.parent.name.az : "Xidmət" };
}

export default async function ServicePage({ params }: PageProps<"/xidmetler/[slug]">) {
  const { slug } = await params;
  const [service, specialists] = await Promise.all([getService(slug), getSpecialists()]);
  if (!service) notFound();
  return (
    <ParentOnly>
      <ServiceDetailView service={service} specialists={specialists} />
    </ParentOnly>
  );
}
