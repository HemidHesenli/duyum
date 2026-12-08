import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpecialistProfileView } from "@/components/specialists-view";
import { getServices, getSpecialist, getSpecialists } from "@/lib/data";

export async function generateStaticParams() {
  return (await getSpecialists()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/mutexessisler/[slug]">): Promise<Metadata> {
  const p = await getSpecialist((await params).slug);
  return { title: p ? p.name : "Mütəxəssis" };
}

export default async function SpecialistPage({ params }: PageProps<"/mutexessisler/[slug]">) {
  const { slug } = await params;
  const [p, services] = await Promise.all([getSpecialist(slug), getServices()]);
  if (!p) notFound();
  return <SpecialistProfileView p={p} services={services} />;
}
