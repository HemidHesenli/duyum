import "server-only";
import { redirect } from "next/navigation";
import { serverClient } from "./supabase/server";

/**
 * Hər admin səhifəsi və əməliyyatı bunu çağırır:
 * 1) giriş edilib, 2) 2FA kodu təsdiqlənib (aal2), 3) istifadəçi `admins` siyahısındadır.
 * Bazada da eyni yoxlama RLS + is_admin() ilə təkrarlanır.
 */
export async function getAdmin() {
  const supabase = await serverClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) return { supabase, state: "anon" as const };
  if (claims.aal !== "aal2") return { supabase, state: "needs-2fa" as const };
  // admins cədvəlini yalnız adminin özü oxuya bilir (RLS: private.is_admin())
  const { data: me } = await supabase.from("admins").select("user_id").eq("user_id", String(claims.sub)).maybeSingle();
  if (!me) return { supabase, state: "forbidden" as const };
  return { supabase, state: "ok" as const, email: String(claims.email ?? "") };
}

export async function requireAdmin() {
  const admin = await getAdmin();
  if (admin.state === "anon") redirect("/admin/login");
  if (admin.state === "needs-2fa") redirect("/admin/login?addim=2fa");
  if (admin.state === "forbidden") {
    await admin.supabase.auth.signOut();
    redirect("/admin/login?xeta=icaze");
  }
  return admin as { supabase: typeof admin.supabase; state: "ok"; email: string };
}
