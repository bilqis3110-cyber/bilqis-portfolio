"use server";

import { redirect } from "next/navigation";
import { ADMIN_USER_ID } from "@/lib/admin-id";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";

export async function signIn(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return {
      status: "error",
      message: "Email dan kata sandi wajib diisi.",
    };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      status: "error",
      message: "Email atau kata sandi tidak cocok. Coba lagi.",
    };
  }

  if (data.user.id !== ADMIN_USER_ID) {
    await supabase.auth.signOut();
    return {
      status: "error",
      message: "Akun ini bukan pengelola situs.",
    };
  }

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
