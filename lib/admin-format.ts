import { services } from "./mock/services";

const dt = new Intl.DateTimeFormat("az-AZ", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Baku" });
const d = new Intl.DateTimeFormat("az-AZ", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

export const fmtDateTime = (iso: string) => dt.format(new Date(iso));
/** "2026-12-12" → "Ş, 12 dek" */
export const fmtDay = (ymd: string) => d.format(new Date(`${ymd}T00:00:00Z`));

export const serviceName = (slug: string | null) =>
  slug ? (services.find((s) => s.slug === slug)?.parent.name.az ?? slug) : "Pulsuz ilk görüş";

export const serviceEmoji = (slug: string | null) => (slug ? (services.find((s) => s.slug === slug)?.emoji ?? "•") : "✨");

export const bookingStatuses = [
  { value: "new", label: "🆕 Yeni", tone: "bg-sun-soft text-terra-dark" },
  { value: "called", label: "📞 Zəng edildi", tone: "bg-grape-soft text-grape" },
  { value: "confirmed", label: "✅ Təsdiqləndi", tone: "bg-[#e6e9dc] text-moss" },
  { value: "cancelled", label: "✖ Ləğv edildi", tone: "bg-sand text-olive/60" },
];

export const messageStatuses = [
  { value: "new", label: "🆕 Yeni", tone: "bg-sun-soft text-terra-dark" },
  { value: "answered", label: "✅ Cavablandı", tone: "bg-[#e6e9dc] text-moss" },
];

export const areaNames: Record<string, string> = {
  nitq: "Nitq",
  emosiya: "Emosiyalar",
  dostluq: "Ünsiyyət",
  herekat: "Hərəkət",
};
