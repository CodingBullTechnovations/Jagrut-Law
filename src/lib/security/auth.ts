import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { User } from "@supabase/supabase-js";

function isAdminUser(user: User): boolean {
  return user.app_metadata?.role === "admin";
}

export async function getCurrentUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    return null;
  }

  return data.user;
}

export async function requireAdminSession() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/admin/login?error=signin_required");
  }

  if (!isAdminUser(user)) {
    redirect("/admin/login?error=admin_access_required");
  }

  return user;
}

export async function requireAdminActionUser() {
  const user = await getCurrentUser();
  if (!user || !isAdminUser(user)) {
    throw new Error("Unauthorized admin action.");
  }

  return user;
}
