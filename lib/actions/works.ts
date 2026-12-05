"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parseJsonArray, workSchema, zodFieldErrors } from "@/lib/admin-validation";
import { requireUser } from "@/lib/auth";
import type { ActionState } from "@/lib/types";

function readWork(formData: FormData) {
  return {
    title: formData.get("title"),
    slug: formData.get("slug"),
    category: formData.get("category"),
    year: formData.get("year"),
    excerpt: formData.get("excerpt"),
    description: formData.get("description"),
    cover_url: formData.get("cover_url"),
    gallery_urls: parseJsonArray(formData.get("gallery_urls")),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    sort_order: formData.get("sort_order") ?? "0",
  };
}

function payloadFromParsed(data: {
  title: string;
  slug: string;
  category: string;
  year?: string;
  excerpt?: string;
  description?: string;
  cover_url?: string;
  gallery_urls: string[];
  featured: boolean;
  published: boolean;
  sort_order: number;
}) {
  return {
    title: data.title,
    slug: data.slug,
    category: data.category,
    year: data.year?.trim() ? data.year.trim() : null,
    excerpt: data.excerpt?.trim() ? data.excerpt.trim() : null,
    description: data.description?.trim() ? data.description.trim() : null,
    cover_url: data.cover_url?.trim() ? data.cover_url.trim() : null,
    gallery_urls: data.gallery_urls,
    featured: data.featured,
    published: data.published,
    sort_order: data.sort_order,
  };
}

export async function createWork(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = workSchema.safeParse(readWork(formData));

  if (!parsed.success) {
    return {
      status: "error",
      message: "Ada isian yang perlu diperiksa.",
      errors: zodFieldErrors(parsed.error),
    };
  }

  const { supabase } = await requireUser();
  const { error } = await supabase.from("works").insert(payloadFromParsed(parsed.data));

  if (error) {
    console.error("createWork failed", error);
    if (error.code === "23505") {
      return {
        status: "error",
        message: "Slug sudah dipakai. Pilih slug lain.",
        errors: { slug: "Slug sudah dipakai karya lain." },
      };
    }
    return { status: "error", message: "Karya belum tersimpan. Coba lagi." };
  }

  revalidatePath("/", "layout");
  redirect("/admin/karya?saved=1");
}

export async function updateWork(
  id: string,
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = workSchema.safeParse(readWork(formData));

  if (!parsed.success) {
    return {
      status: "error",
      message: "Ada isian yang perlu diperiksa.",
      errors: zodFieldErrors(parsed.error),
    };
  }

  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("works")
    .update(payloadFromParsed(parsed.data))
    .eq("id", id);

  if (error) {
    console.error("updateWork failed", error);
    if (error.code === "23505") {
      return {
        status: "error",
        message: "Slug sudah dipakai. Pilih slug lain.",
        errors: { slug: "Slug sudah dipakai karya lain." },
      };
    }
    return { status: "error", message: "Karya belum tersimpan. Coba lagi." };
  }

  revalidatePath("/", "layout");
  redirect("/admin/karya?saved=1");
}

export async function setWorkPublished(id: string, published: boolean) {
  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("works")
    .update({ published })
    .eq("id", id);

  if (error) throw error;
  revalidatePath("/", "layout");
}

export async function deleteWork(id: string) {
  const { supabase } = await requireUser();
  const { error } = await supabase.from("works").delete().eq("id", id);

  if (error) throw error;
  revalidatePath("/", "layout");
}
