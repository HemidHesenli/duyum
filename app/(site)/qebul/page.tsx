import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingView } from "@/components/booking-view";
import { getServices, getSite, getSpecialists } from "@/lib/data";

export const metadata: Metadata = { title: "Qəbula yazılma" };

export default async function BookingPage() {
  const [services, specialists, site] = await Promise.all([getServices(), getSpecialists(), getSite()]);
  return (
    <Suspense>
      <BookingView services={services} specialists={specialists} site={site} />
    </Suspense>
  );
}
