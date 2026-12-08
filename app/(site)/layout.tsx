import { cookies } from "next/headers";
import { FloatingButtons, Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PrefsProvider } from "@/components/prefs";
import { getSite } from "@/lib/data";
import type { Lang, Mode } from "@/lib/types";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const jar = await cookies();
  const mode: Mode = jar.get("duyum-mode")?.value === "parent" ? "parent" : "kid";
  const lang: Lang = jar.get("duyum-lang")?.value === "ru" ? "ru" : "az";
  const site = await getSite();

  return (
    <PrefsProvider initialMode={mode} initialLang={lang}>
      <Header site={site} />
      <main className="min-h-[60vh]">{children}</main>
      <Footer site={site} />
      <FloatingButtons site={site} />
    </PrefsProvider>
  );
}
