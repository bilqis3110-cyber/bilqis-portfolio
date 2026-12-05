import { z } from "zod";

const optionalText = (max: number, message?: string) =>
  z
    .string()
    .trim()
    .max(max, message ?? `Maksimal ${max} karakter.`)
    .optional()
    .or(z.literal(""));

const requiredText = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `Minimal ${min} karakter.`)
    .max(max, `Maksimal ${max} karakter.`);

export const profileSchema = z.object({
  display_name: requiredText(1, 80),
  tagline: requiredText(1, 120),
  hero_kicker: requiredText(1, 120),
  hero_quote: requiredText(1, 400),
  manifesto_lead: requiredText(1, 500),
  manifesto_body: requiredText(1, 4000),
  pull_quote: requiredText(1, 240),
  about_lead: requiredText(1, 300),
  about_body: requiredText(1, 5000),
  availability: requiredText(1, 200),
  location: requiredText(1, 120),
  school: requiredText(1, 120),
  period: requiredText(1, 40),
  email: z
    .string()
    .trim()
    .max(120)
    .refine(
      (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      "Alamat email belum valid.",
    )
    .optional()
    .or(z.literal("")),
  instagram: optionalText(200),
  whatsapp: optionalText(40),
  portrait_url: optionalText(1000),
  skills: z
    .array(
      z.object({
        label: z.string().trim().min(1, "Nama keahlian wajib diisi.").max(80),
        note: optionalText(300),
      }),
    )
    .max(12, "Maksimal 12 keahlian."),
  principles: z
    .array(
      z.object({
        title: z.string().trim().min(1, "Judul prinsip wajib diisi.").max(60),
        body: z.string().trim().min(1, "Isi prinsip wajib diisi.").max(300),
      }),
    )
    .max(6, "Maksimal 6 prinsip."),
});

export const workSchema = z.object({
  title: requiredText(2, 160),
  slug: z
    .string()
    .trim()
    .min(2, "Slug wajib diisi.")
    .max(160)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug hanya boleh huruf kecil, angka, dan tanda hubung.",
    ),
  category: requiredText(1, 40),
  year: optionalText(20),
  excerpt: optionalText(300),
  description: optionalText(10000),
  cover_url: optionalText(1000),
  gallery_urls: z.array(z.string().trim().max(1000)).max(12).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
});

export const gallerySchema = z.object({
  title: requiredText(1, 120),
  caption: optionalText(300),
  image_url: requiredText(1, 1000),
  year: optionalText(20),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
});

export const experienceRowSchema = z.object({
  id: z.string().uuid().optional(),
  year: requiredText(1, 40),
  title: requiredText(1, 120),
  role: optionalText(120),
  description: optionalText(600),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
});

export const experienceListSchema = z
  .array(experienceRowSchema)
  .max(30, "Maksimal 30 baris kronik.");

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Kata sandi saat ini wajib diisi."),
    password: z
      .string()
      .min(8, "Kata sandi baru minimal 8 karakter.")
      .max(72, "Kata sandi maksimal 72 karakter."),
    confirm: z.string().min(1, "Konfirmasi kata sandi wajib diisi."),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Konfirmasi kata sandi tidak cocok.",
    path: ["confirm"],
  });

export function parseJsonArray(value: FormDataEntryValue | null): unknown {
  try {
    const parsed = JSON.parse(String(value ?? "[]"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function zodFieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return errors;
}
