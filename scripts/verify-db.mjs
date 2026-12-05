import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY");
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const content = await supabase
  .from("site_content")
  .select("display_name, manifesto_body, principles, skills, availability")
  .eq("id", 1)
  .maybeSingle();

const works = await supabase
  .from("works")
  .select("title, slug, category, featured, published")
  .order("sort_order");

const gallery = await supabase.from("gallery").select("title, image_url");
const experiences = await supabase.from("experiences").select("year, title");

if (content.error || works.error || gallery.error || experiences.error) {
  console.error({
    content: content.error,
    works: works.error,
    gallery: gallery.error,
    experiences: experiences.error,
  });
  process.exit(1);
}

console.log({
  site: {
    name: content.data?.display_name,
    manifestoLength: content.data?.manifesto_body?.length,
    principles: content.data?.principles?.length,
    skills: content.data?.skills?.length,
    availability: content.data?.availability,
  },
  works: works.data,
  gallery: gallery.data?.length,
  experiences: experiences.data,
});
