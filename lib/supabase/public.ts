import { createClient } from "@supabase/supabase-js";
import type { Database } from "../database.types";
import { SUPABASE_KEY, SUPABASE_URL } from "./env";

/** Sessiyasız klient: public oxuma və ziyarətçi formaları üçün (RLS anon kimi yoxlayır) */
export function publicClient() {
  return createClient<Database>(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
