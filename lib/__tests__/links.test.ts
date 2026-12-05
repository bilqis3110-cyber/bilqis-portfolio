import { describe, expect, it } from "vitest";
import { instagramHref, whatsappHref } from "../links";

describe("instagramHref", () => {
  it("turns a handle into a full profile URL", () => {
    expect(instagramHref("@bilqis")).toBe("https://instagram.com/bilqis");
    expect(instagramHref("bilqis")).toBe("https://instagram.com/bilqis");
  });

  it("keeps a full URL as-is", () => {
    expect(instagramHref("https://instagram.com/bilqis")).toBe(
      "https://instagram.com/bilqis",
    );
  });
});

describe("whatsappHref", () => {
  it("prefixes an Indonesian local number with 62", () => {
    expect(whatsappHref("0812-3456-7890")).toBe("https://wa.me/6281234567890");
  });

  it("keeps an already international number", () => {
    expect(whatsappHref("6281234567890")).toBe("https://wa.me/6281234567890");
  });

  it("returns null for something too short to be a number", () => {
    expect(whatsappHref("123")).toBeNull();
  });
});
