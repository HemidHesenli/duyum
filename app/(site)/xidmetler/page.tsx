import type { Metadata } from "next";
import { ParentOnly } from "@/components/parent-only";
import { ServicesView } from "@/components/services-view";
import { getServices, getSpecialists } from "@/lib/data";

export const metadata: Metadata = { title: "Xidmətlər" };

export default async function ServicesPage() {
  const [services, specialists] = await Promise.all([getServices(), getSpecialists()]);
  return (
    <ParentOnly>
      <ServicesView services={services} specialists={specialists} />
    </ParentOnly>
  );
}
