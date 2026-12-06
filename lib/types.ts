export type Skill = {
  label: string;
  note?: string;
};

export type Principle = {
  title: string;
  body: string;
};

export type SiteContent = {
  id: number;
  display_name: string;
  tagline: string;
  hero_kicker: string;
  hero_quote: string;
  manifesto_lead: string;
  manifesto_body: string;
  pull_quote: string;
  about_lead: string;
  about_body: string;
  principles: Principle[];
  availability: string;
  portrait_url: string | null;
  email: string | null;
  instagram: string | null;
  whatsapp: string | null;
  location: string;
  school: string;
  period: string;
  skills: Skill[];
  updated_at: string;
};

export type Work = {
  id: string;
  title: string;
  slug: string;
  category: string;
  year: string | null;
  excerpt: string | null;
  description: string | null;
  cover_url: string | null;
  gallery_urls: string[];
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  caption: string | null;
  image_url: string;
  year: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Experience = {
  id: string;
  year: string;
  title: string;
  role: string | null;
  description: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  read: boolean;
  created_at: string;
};

export type WorkInput = {
  title: string;
  slug: string;
  category: string;
  year?: string | null;
  excerpt?: string | null;
  description?: string | null;
  cover_url?: string | null;
  gallery_urls?: string[];
  featured?: boolean;
  published?: boolean;
  sort_order?: number;
};

export type GalleryInput = {
  title: string;
  caption?: string | null;
  image_url: string;
  year?: string | null;
  sort_order?: number;
};

export type ExperienceInput = {
  year: string;
  title: string;
  role?: string | null;
  description?: string | null;
  sort_order?: number;
};

export type ActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
};
