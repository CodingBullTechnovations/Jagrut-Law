import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig, getSupabaseServerConfig } from "@/lib/supabase/config";
import type { Database } from "@/types/supabase";

export function createSupabaseAdminClient() {
  const { NEXT_PUBLIC_SUPABASE_URL } = getSupabasePublicConfig();
  const { SUPABASE_SERVICE_ROLE_KEY } = getSupabaseServerConfig();

  if (!SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is required for admin client usage.");
  }

  return createClient<Database>(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      persistSession: false
    }
  });
}
