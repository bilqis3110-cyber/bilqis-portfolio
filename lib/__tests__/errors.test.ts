import { describe, expect, it } from "vitest";
import { isMissingConfigError, MissingConfigError } from "../errors";

describe("MissingConfigError", () => {
  it("names every missing env var", () => {
    const error = new MissingConfigError([
      "NEXT_PUBLIC_SUPABASE_URL",
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    ]);

    expect(error.missing).toHaveLength(2);
    expect(error.message).toContain("NEXT_PUBLIC_SUPABASE_URL");
    expect(isMissingConfigError(error)).toBe(true);
  });

  it("does not misidentify other errors", () => {
    expect(isMissingConfigError(new Error("boom"))).toBe(false);
  });
});
