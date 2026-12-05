import { cache } from "react";
import { FALLBACK_SITE_CONTENT } from "@/lib/fallback";
import { getPublicClient } from "@/lib/supabase/public";
import type {
  Experience,
  GalleryItem,
  SiteContent,
  Work,
} from "@/lib/types";

export const getSiteContent = cache(async (): Promise<SiteContent> => {
  const supabase = getPublicClient();
  const { data, error } = await supabase
    .from("site_content")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) throw error;
  return (data as SiteContent | null) ?? FALLBACK_SITE_CONTENT;
});

type WorksOptions = {
  includeUnpublished?: boolean;
  category?: string;
  limit?: number;
};

export const getWorks = cache(
  async (options: WorksOptions = {}): Promise<Work[]> => {
    const supabase = getPublicClient();
    let query = supabase
      .from("works")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (!options.includeUnpublished) query = query.eq("published", true);
    if (options.category) query = query.eq("category", options.category);
    if (options.limit) query = query.limit(options.limit);

    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []) as Work[];
  },
);

export const getFeaturedWorks = cache(async (limit = 3): Promise<Work[]> => {
  const supabase = getPublicClient();
  const { data, error } = await supabase
    .from("works")
    .select("*")
    .eq("published", true)
    .eq("featured", true)
    .order("sort_order", { ascending: true })
    .limit(limit);

  if (error) throw error;
  return (data ?? []) as Work[];
});

export const getWorkBySlug = cache(async (slug: string): Promise<Work | null> => {
  const supabase = getPublicClient();
  const { data, error } = await supabase
    .from("works")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) throw error;
  return (data as Work | null) ?? null;
});

export const getWorkCategories = cache(async (): Promise<string[]> => {
  const works = await getWorks();
  return Array.from(new Set(works.map((work) => work.category))).sort((a, b) =>
    a.localeCompare(b, "id"),
  );
});

export const getGallery = cache(async (): Promise<GalleryItem[]> => {
  const supabase = getPublicClient();
  const { data, error } = await supabase
    .from("gallery")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as GalleryItem[];
});

export const getExperiences = cache(async (): Promise<Experience[]> => {
  const supabase = getPublicClient();
  const { data, error } = await supabase
    .from("experiences")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) throw error;
  return (data ?? []) as Experience[];
});
