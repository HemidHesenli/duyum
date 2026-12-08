import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "../database.types";
import { SUPABASE_KEY, SUPABASE_URL } from "./env";

/** Admin sessiyası ilə server klienti (cookie-lərdən) */
export async function serverClient() {
  const jar = await cookies();
  return createServerClient<Database>(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => jar.set(name, value, options));
        } catch {
          // Server Component-dən yazmaq olmur; sessiyanı proxy yeniləyir
        }
      },
    },
  });
}
