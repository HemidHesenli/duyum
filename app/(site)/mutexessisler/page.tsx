import type { Metadata } from "next";
import { SpecialistsView } from "@/components/specialists-view";
import { getServices, getSpecialists } from "@/lib/data";

export const metadata: Metadata = { title: "Mütəxəssislər" };

export default async function SpecialistsPage() {
  const [specialists, services] = await Promise.all([getSpecialists(), getServices()]);
  return <SpecialistsView specialists={specialists} services={services} />;
}
