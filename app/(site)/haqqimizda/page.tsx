import type { Metadata } from "next";
import { ParentOnly } from "@/components/parent-only";
import { AboutView } from "@/components/about-view";
import { getRooms, getSite } from "@/lib/data";

export const metadata: Metadata = { title: "Haqqımızda" };

export default async function AboutPage() {
  const [rooms, site] = await Promise.all([getRooms(), getSite()]);
  return (
    <ParentOnly>
      <AboutView rooms={rooms} site={site} />
    </ParentOnly>
  );
}
