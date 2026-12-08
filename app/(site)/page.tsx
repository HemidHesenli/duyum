import { Hero } from "@/components/hero";
import { HomeSections } from "@/components/home";
import { getServices, getSite, getSpecialists, getTestimonials } from "@/lib/data";

export default async function HomePage() {
  const [services, specialists, testimonials, site] = await Promise.all([
    getServices(),
    getSpecialists(),
    getTestimonials(),
    getSite(),
  ]);
  return (
    <>
      <Hero />
      <HomeSections services={services} specialists={specialists} testimonials={testimonials} site={site} />
    </>
  );
}
