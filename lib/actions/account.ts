"use server";

import { passwordSchema, zodFieldErrors } from "@/lib/admin-validation";
import { requireUser } from "@/lib/auth";
import type { ActionState } from "@/lib/types";

export async function updatePassword(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = passwordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    password: formData.get("password"),
    confirm: formData.get("confirm"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa isian kata sandi.",
      errors: zodFieldErrors(parsed.error),
    };
  }

  const { supabase, user } = await requireUser();

  if (!user.email) {
    return {
      status: "error",
      message: "Akun ini tidak memiliki email. Ubah lewat dashboard Supabase.",
    };
  }

  const { error: reauthError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: parsed.data.currentPassword,
  });

  if (reauthError) {
    return {
      status: "error",
      message: "Kata sandi saat ini tidak cocok.",
      errors: { currentPassword: "Kata sandi saat ini tidak cocok." },
    };
  }

  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error) {
    console.error("updatePassword failed", error);
    return {
      status: "error",
      message: "Kata sandi belum berubah. Coba lagi.",
    };
  }

  return {
    status: "success",
    message: "Kata sandi diperbarui. Simpan di tempat yang aman.",
  };
}
