"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { contactFieldErrors, contactSchema } from "@/lib/validation";
import { requireUser } from "@/lib/auth";
import type { ActionState } from "@/lib/types";

export async function sendMessage(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = contactSchema.safeParse({
    ...values,
    website: formData.get("website"),
    startedAt: formData.get("startedAt"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa kembali isian yang ditandai.",
      errors: contactFieldErrors(parsed.error),
      values,
    };
  }

  if (Date.now() - parsed.data.startedAt < 2000) {
    return {
      status: "error",
      message: "Tunggu sebentar lagi, lalu kirim ulang pesannya.",
      values,
    };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject?.trim() ? parsed.data.subject.trim() : null,
    message: parsed.data.message,
  });

  if (error) {
    console.error("sendMessage failed", error);
    return {
      status: "error",
      message:
        "Pesan belum terkirim. Coba lagi sebentar, atau hubungi lewat kanal lain.",
      values,
    };
  }

  revalidatePath("/admin/pesan");

  return {
    status: "success",
    message:
      "Pesan terkirim. Terima kasih — Bilqis akan membalas dalam 1–2 hari.",
  };
}

export async function markMessageRead(id: string, read: boolean) {
  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("messages")
    .update({ read })
    .eq("id", id);

  if (error) throw error;

  revalidatePath("/admin/pesan");
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(id: string) {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("messages").delete().eq("id", id);

  if (error) throw error;

  revalidatePath("/admin/pesan");
  revalidatePath("/admin", "layout");
}
