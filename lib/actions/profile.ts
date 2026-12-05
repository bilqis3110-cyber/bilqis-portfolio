"use server";

import { revalidatePath } from "next/cache";
import {
  experienceListSchema,
  parseJsonArray,
  profileSchema,
  zodFieldErrors,
} from "@/lib/admin-validation";
import { requireUser } from "@/lib/auth";
import type { ActionState } from "@/lib/types";

export async function updateProfile(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = profileSchema.safeParse({
    display_name: formData.get("display_name"),
    tagline: formData.get("tagline"),
    hero_kicker: formData.get("hero_kicker"),
    hero_quote: formData.get("hero_quote"),
    manifesto_lead: formData.get("manifesto_lead"),
    manifesto_body: formData.get("manifesto_body"),
    pull_quote: formData.get("pull_quote"),
    about_lead: formData.get("about_lead"),
    about_body: formData.get("about_body"),
    availability: formData.get("availability"),
    location: formData.get("location"),
    school: formData.get("school"),
    period: formData.get("period"),
    email: formData.get("email"),
    instagram: formData.get("instagram"),
    whatsapp: formData.get("whatsapp"),
    portrait_url: formData.get("portrait_url"),
    skills: parseJsonArray(formData.get("skills")),
    principles: parseJsonArray(formData.get("principles")),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Ada isian yang perlu diperiksa.",
      errors: zodFieldErrors(parsed.error),
    };
  }

  const { supabase } = await requireUser();
  const data = parsed.data;

  const { error } = await supabase
    .from("site_content")
    .update({
      display_name: data.display_name,
      tagline: data.tagline,
      hero_kicker: data.hero_kicker,
      hero_quote: data.hero_quote,
      manifesto_lead: data.manifesto_lead,
      manifesto_body: data.manifesto_body,
      pull_quote: data.pull_quote,
      about_lead: data.about_lead,
      about_body: data.about_body,
      availability: data.availability,
      location: data.location,
      school: data.school,
      period: data.period,
      email: data.email?.trim() ? data.email.trim() : null,
      instagram: data.instagram?.trim() ? data.instagram.trim() : null,
      whatsapp: data.whatsapp?.trim() ? data.whatsapp.trim() : null,
      portrait_url: data.portrait_url?.trim() ? data.portrait_url.trim() : null,
      skills: data.skills.map((skill) => ({
        label: skill.label,
        ...(skill.note?.trim() ? { note: skill.note.trim() } : {}),
      })),
      principles: data.principles,
    })
    .eq("id", 1);

  if (error) {
    console.error("updateProfile failed", error);
    return {
      status: "error",
      message: "Profil belum tersimpan. Coba lagi.",
    };
  }

  revalidatePath("/", "layout");

  return {
    status: "success",
    message: "Profil tersimpan dan situs sudah diperbarui.",
  };
}

export async function updateExperiences(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const raw = formData.get("experiences");

  if (typeof raw !== "string" || raw.trim() === "") {
    return {
      status: "error",
      message: "Data kronik tidak terkirim. Muat ulang lalu coba lagi.",
    };
  }

  const parsed = experienceListSchema.safeParse(parseJsonArray(raw));

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Data kronik belum valid.",
    };
  }

  const { supabase } = await requireUser();
  const rows = parsed.data;

  const { data: existing, error: readError } = await supabase
    .from("experiences")
    .select("id");

  if (readError) {
    console.error("updateExperiences read failed", readError);
    return { status: "error", message: "Kronik belum bisa dibaca." };
  }

  const existingIds = new Set((existing ?? []).map((row) => row.id as string));
  const submittedIds = new Set(rows.map((row) => row.id));

  for (const [index, row] of rows.entries()) {
    const { error } = await supabase.from("experiences").upsert(
      {
        id: row.id,
        year: row.year,
        title: row.title,
        role: row.role?.trim() ? row.role.trim() : null,
        description: row.description?.trim() ? row.description.trim() : null,
        sort_order: index + 1,
      },
      { onConflict: "id" },
    );

    if (error) {
      console.error("updateExperiences row failed", error);
      return {
        status: "error",
        message: "Sebagian kronik belum tersimpan. Coba lagi.",
      };
    }
  }

  const removed = [...existingIds].filter((id) => !submittedIds.has(id));

  if (removed.length > 0) {
    const { error } = await supabase
      .from("experiences")
      .delete()
      .in("id", removed);

    if (error) {
      console.error("updateExperiences delete failed", error);
      return {
        status: "error",
        message: "Kronik yang dihapus belum tersinkron. Coba lagi.",
      };
    }
  }

  revalidatePath("/", "layout");

  return {
    status: "success",
    message: "Kronik tersimpan dan situs sudah diperbarui.",
  };
}
