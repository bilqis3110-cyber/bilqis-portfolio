import "server-only";
import { redirect } from "next/navigation";
import { ADMIN_USER_ID } from "@/lib/admin-id";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function requireUser() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.id !== ADMIN_USER_ID) {
    if (user) await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return { user, supabase };
}
