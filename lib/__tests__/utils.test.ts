import { describe, expect, it } from "vitest";
import { cn, formatDateID, slugify, splitParagraphs } from "../utils";

describe("slugify", () => {
  it("makes a url-safe slug from an Indonesian title", () => {
    expect(slugify("Monolog: Suara yang Tak Pulang")).toBe(
      "monolog-suara-yang-tak-pulang",
    );
  });

  it("collapses separators and strips punctuation", () => {
    expect(slugify("  Laporan  Pertanggungjawaban — Pramuka 2025/2026 ")).toBe(
      "laporan-pertanggungjawaban-pramuka-2025-2026",
    );
  });

  it("falls back to karya when there is nothing to slug", () => {
    expect(slugify("   —  ")).toBe("karya");
  });
});

describe("splitParagraphs", () => {
  it("splits on blank lines and trims each paragraph", () => {
    expect(splitParagraphs("Baris satu.\n\nBaris dua.\n\n\nBaris tiga.")).toEqual([
      "Baris satu.",
      "Baris dua.",
      "Baris tiga.",
    ]);
  });

  it("returns an empty array for missing text", () => {
    expect(splitParagraphs(null)).toEqual([]);
    expect(splitParagraphs("   ")).toEqual([]);
  });
});

describe("formatDateID", () => {
  it("formats a date in Indonesian", () => {
    expect(formatDateID("2026-12-05T10:00:00.000Z")).toBe("5 Desember 2026");
  });

  it("returns an em dash for an invalid date", () => {
    expect(formatDateID("not-a-date")).toBe("—");
  });
});

describe("cn", () => {
  it("drops falsy values and joins the rest", () => {
    expect(cn("a", false, undefined, "b", null)).toBe("a b");
  });
});
