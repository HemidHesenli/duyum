import type { Metadata } from "next";
import { GamesView } from "@/components/games-view";
import { getGames, getServices } from "@/lib/data";

export const metadata: Metadata = { title: "Kəşf oyunları və inkişaf testi" };

export default async function GamesPage() {
  const [games, services] = await Promise.all([getGames(), getServices()]);
  return <GamesView {...games} services={services} />;
}
