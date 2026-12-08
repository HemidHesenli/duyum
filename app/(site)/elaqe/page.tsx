import type { Metadata } from "next";
import { ParentOnly } from "@/components/parent-only";
import { ContactView } from "@/components/contact-view";
import { getSite } from "@/lib/data";

export const metadata: Metadata = { title: "Əlaqə" };

export default async function ContactPage() {
  return (
    <ParentOnly>
      <ContactView site={await getSite()} />
    </ParentOnly>
  );
}
