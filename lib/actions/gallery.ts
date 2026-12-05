"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { gallerySchema, zodFieldErrors } from "@/lib/admin-validation";
import { requireUser } from "@/lib/auth";
import type { ActionState } from "@/lib/types";

function readGallery(formData: FormData) {
  return {
    title: formData.get("title"),
    caption: formData.get("caption"),
    image_url: formData.get("image_url"),
    year: formData.get("year"),
    sort_order: formData.get("sort_order") ?? "0",
  };
}

export async function createGalleryItem(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = gallerySchema.safeParse(readGallery(formData));

  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa judul dan gambar plate.",
      errors: zodFieldErrors(parsed.error),
    };
  }

  const { supabase } = await requireUser();
  const { error } = await supabase.from("gallery").insert({
    title: parsed.data.title,
    caption: parsed.data.caption?.trim() ? parsed.data.caption.trim() : null,
    image_url: parsed.data.image_url,
    year: parsed.data.year?.trim() ? parsed.data.year.trim() : null,
    sort_order: parsed.data.sort_order,
  });

  if (error) {
    console.error("createGalleryItem failed", error);
    return { status: "error", message: "Plate belum tersimpan. Coba lagi." };
  }

  revalidatePath("/", "layout");
  redirect("/admin/galeri?saved=1");
}

export async function updateGalleryItem(
  id: string,
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = gallerySchema.safeParse(readGallery(formData));

  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa isian plate.",
      errors: zodFieldErrors(parsed.error),
    };
  }

  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("gallery")
    .update({
      title: parsed.data.title,
      caption: parsed.data.caption?.trim() ? parsed.data.caption.trim() : null,
      image_url: parsed.data.image_url,
      year: parsed.data.year?.trim() ? parsed.data.year.trim() : null,
      sort_order: parsed.data.sort_order,
    })
    .eq("id", id);

  if (error) {
    console.error("updateGalleryItem failed", error);
    return { status: "error", message: "Plate belum tersimpan. Coba lagi." };
  }

  revalidatePath("/", "layout");
  return { status: "success", message: "Plate tersimpan." };
}

export async function deleteGalleryItem(id: string) {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("gallery").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/", "layout");
}
