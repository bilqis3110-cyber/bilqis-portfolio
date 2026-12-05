import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(80, "Nama maksimal 80 karakter."),
  email: z
    .string()
    .trim()
    .email("Alamat email belum valid.")
    .max(120, "Email maksimal 120 karakter."),
  subject: z
    .string()
    .trim()
    .max(120, "Subjek maksimal 120 karakter.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter.")
    .max(2000, "Pesan maksimal 2.000 karakter."),
  website: z.string().max(0, "Pesan tidak dapat dikirim.").optional(),
  startedAt: z.coerce
    .number()
    .int()
    .nonnegative("Waktu pengiriman tidak valid."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function contactFieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) {
      errors[key] = issue.message;
    }
  }

  return errors;
}
