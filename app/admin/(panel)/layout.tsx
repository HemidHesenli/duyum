import { SideNav } from "@/components/admin/controls";
import { requireAdmin } from "@/lib/admin-auth";
import { Logo } from "@/components/ui";
import { signOutAction } from "../actions";

/** Qorunan panel: hər açılışda server admin + 2FA yoxlayır */
export default async function PanelLayout({ children }: LayoutProps<"/admin">) {
  const { supabase, email } = await requireAdmin();
  const [b, m] = await Promise.all([
    supabase.from("bookings").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("status", "new"),
  ]);

  const items = [
    { href: "/admin", label: "Ümumi baxış", icon: "🏠" },
    { href: "/admin/qebul", label: "Qəbul sorğuları", icon: "📅", badge: b.count ?? 0 },
    { href: "/admin/mesajlar", label: "Mesajlar", icon: "✉️", badge: m.count ?? 0 },
    { href: "/admin/testler", label: "Test nəticələri", icon: "📝" },
    { href: "/admin/mutexessisler", label: "Mütəxəssislər", icon: "👩‍⚕️" },
  ];

  return (
    <div className="lg:grid lg:min-h-screen lg:grid-cols-[17rem_1fr]">
      <aside className="bg-olive p-4 text-cream lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:p-6">
        <div className="mb-4 flex items-center justify-between gap-3 lg:mb-8 lg:block">
          <div className="rounded-2xl bg-cream px-3 py-2">
            <Logo />
          </div>
          <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink lg:mt-3 lg:inline-block">Admin panel</span>
        </div>
        <SideNav items={items} />
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-cream/15 pt-4 lg:mt-auto lg:block">
          <p className="truncate text-xs text-cream/70" title={email}>{email}</p>
          <form action={signOutAction}>
            <button type="submit" className="rounded-full bg-cream/10 px-4 py-2 text-sm font-bold hover:bg-cream/20 lg:mt-3 lg:w-full">
              Çıxış
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 p-4 sm:p-8">{children}</main>
    </div>
  );
}
