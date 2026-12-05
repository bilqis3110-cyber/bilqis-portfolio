import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  Experience,
  GalleryItem,
  Message,
  SiteContent,
  Work,
} from "@/lib/types";

export async function getAdminSiteContent(): Promise<SiteContent | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("site_content")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) throw error;
  return (data as SiteContent | null) ?? null;
}

export async function getAdminWorks(): Promise<Work[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("works")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Work[];
}

export async function getAdminWorkById(id: string): Promise<Work | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("works")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return (data as Work | null) ?? null;
}

export async function getAdminGallery(): Promise<GalleryItem[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("gallery")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as GalleryItem[];
}

export async function getAdminExperiences(): Promise<Experience[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("experiences")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) throw error;
  return (data ?? []) as Experience[];
}

export async function getAdminMessages(): Promise<Message[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Message[];
}

export async function getDashboardStats() {
  const supabase = await createSupabaseServerClient();

  const [works, published, gallery, messages, unread] = await Promise.all([
    supabase.from("works").select("id", { count: "exact", head: true }),
    supabase
      .from("works")
      .select("id", { count: "exact", head: true })
      .eq("published", true),
    supabase.from("gallery").select("id", { count: "exact", head: true }),
    supabase.from("messages").select("id", { count: "exact", head: true }),
    supabase
      .from("messages")
      .select("id", { count: "exact", head: true })
      .eq("read", false),
  ]);

  const error =
    works.error || published.error || gallery.error || messages.error || unread.error;
  if (error) throw error;

  return {
    works: works.count ?? 0,
    published: published.count ?? 0,
    gallery: gallery.count ?? 0,
    messages: messages.count ?? 0,
    unread: unread.count ?? 0,
  };
}
