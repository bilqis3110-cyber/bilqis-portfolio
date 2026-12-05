import { describe, expect, it } from "vitest";
import { contactFieldErrors, contactSchema } from "../validation";

const valid = {
  name: "Bilqis Keysa",
  email: "bilqis@example.com",
  subject: "Undangan MC",
  message: "Saya ingin mengundang Bilqis untuk menjadi MC acara sekolah.",
  website: "",
  startedAt: Date.now() - 5000,
};

describe("contactSchema", () => {
  it("accepts a complete, valid message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("accepts an empty subject", () => {
    const result = contactSchema.safeParse({ ...valid, subject: "" });
    expect(result.success).toBe(true);
  });

  it("rejects a short message", () => {
    const result = contactSchema.safeParse({ ...valid, message: "Halo" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({ ...valid, email: "bukan-email" });
    expect(result.success).toBe(false);
  });

  it("rejects a filled honeypot", () => {
    const result = contactSchema.safeParse({ ...valid, website: "spam.example" });
    expect(result.success).toBe(false);
  });

  it("coerces a numeric timestamp from form data", () => {
    const result = contactSchema.safeParse({ ...valid, startedAt: "1700000000000" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.startedAt).toBe(1700000000000);
  });

  it("maps errors to field names for the form", () => {
    const result = contactSchema.safeParse({ ...valid, name: "A", email: "x" });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = contactFieldErrors(result.error);
      expect(errors.name).toBeTruthy();
      expect(errors.email).toBeTruthy();
    }
  });
});
